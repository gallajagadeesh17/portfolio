"use client";

import React, { useEffect, useRef, useState } from "react";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";
import {
  getGSAP,
  prefersReducedMotion,
  animateLineMaskReveal,
} from "@/lib/gsap";
import {
  MapPin,
  Phone,
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  FileText,
  Send,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

const INQUIRY_TYPES = [
  "Full-Stack Role",
  "GenAI Engineering",
  "APM Opportunity",
  "Freelance Build",
] as const;

interface SubmittedReceipt {
  senderName: string;
  topic: string;
  refCode: string;
  timestamp: string;
}

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLSpanElement>(null);
  const scrubBandRef = useRef<HTMLDivElement>(null);
  const hasFlippedRef = useRef(false);

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGSAP();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      animateLineMaskReveal(section);

      if (reduced) return;

      const entranceItems = section.querySelectorAll("[data-contact-reveal]");
      if (entranceItems.length > 0) {
        gsap.fromTo(
          entranceItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      if (scrubBandRef.current) {
        gsap.fromTo(
          scrubBandRef.current,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D Flip & Stamp Punch animation when switching between Form and Dispatch Receipt
  useEffect(() => {
    if (status === "sending" || status === "error") return;
    if (!hasFlippedRef.current && status === "idle") return;

    const card = cardRef.current;
    if (!card) return;

    const { gsap } = getGSAP();
    const reduced = prefersReducedMotion();

    if (reduced) {
      gsap.set(card, { rotateY: 0, scale: 1, opacity: 1 });
      if (stampRef.current) {
        gsap.set(stampRef.current, { scale: 1, opacity: 1 });
      }
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      card,
      {
        rotateY: status === "success" ? -14 : 14,
        scale: 0.97,
        opacity: 0.25,
      },
      {
        rotateY: 0,
        scale: 1,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
        transformPerspective: 1200,
      },
      0
    );

    if (status === "success" && stampRef.current) {
      tl.fromTo(
        stampRef.current,
        { scale: 1.35, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          ease: "back.out(1.6)",
        },
        0.25
      );
    }

    return () => {
      tl.kill();
    };
  }, [status]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      topic.trim()
        ? `Portfolio Inquiry: ${topic.trim()}`
        : `Portfolio Message from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      [
        name.trim() ? `Name: ${name.trim()}` : null,
        email.trim() ? `Email: ${email.trim()}` : null,
        "",
        message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join("\n")
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSelectInquiry = (inquiry: string) => {
    setTopic(inquiry);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    const capturedName = name.trim();
    const capturedTopic = topic.trim() || "Direct Inquiry";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not send message right now. Please use the direct email link below."
        );
        return;
      }

      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const nowLabel = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      hasFlippedRef.current = true;
      setReceipt({
        senderName: capturedName,
        topic: capturedTopic,
        refCode: `REF #GJ-${randomCode}`,
        timestamp: nowLabel,
      });
      setStatus("success");
      setFeedback(data.message || `Sent to ${profileData.email}`);
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending. Please use the direct email link below."
      );
    }
  };

  const handleReset = () => {
    hasFlippedRef.current = true;
    setStatus("idle");
    setFeedback("");
    setReceipt(null);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#0A0B0D] border-y border-white/10 text-[#F4F4F5] lg:min-h-screen lg:flex lg:flex-col lg:justify-between pt-14 pb-8 lg:pt-14 lg:pb-6 relative overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto w-full px-5 sm:px-8 box-border my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Column: Contact Details, Live IST Status & Quick Actions */}
          <div className="lg:col-span-5 min-w-0 w-full">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#F59E0B] mb-3">
              07 / CONTACT
            </p>

            {/* Local IST Status & Availability Pill */}
            <div
              data-contact-reveal
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111318] px-3.5 py-1.5 mb-5 max-w-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse shrink-0" />
              <span className="font-mono text-[11px] text-[#F4F4F5]/90 truncate">
                Guntur, IN · IST · Available for Immediate Joining
              </span>
            </div>

            <div className="overflow-hidden">
              <h2
                data-reveal-line
                className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#F4F4F5]"
              >
                Let&apos;s build{" "}
                <span className="font-serif italic font-normal text-[#F59E0B]">
                  something useful.
                </span>
              </h2>
            </div>

            <p
              data-contact-reveal
              className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed"
            >
              Open to Full-Stack, GenAI, and APM roles. Available for immediate
              joining and engineering collaborations.
            </p>

            <div
              data-contact-reveal
              className="mt-6 border-t border-white/10 divide-y divide-white/10"
            >
              <div className="py-3 flex items-center justify-between gap-3 min-w-0">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA] shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Location
                </span>
                <span className="text-sm text-[#F4F4F5] font-medium text-right truncate">
                  {profileData.location}
                </span>
              </div>

              <div className="py-3 flex items-center justify-between gap-3 min-w-0">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA] shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Phone
                </span>
                <a
                  href={socialLinks.phone.url}
                  className="text-sm font-mono text-[#F4F4F5] hover:text-[#F59E0B] transition-colors truncate"
                >
                  {profileData.phone}
                </a>
              </div>

              <div className="py-3 flex items-center justify-between gap-3 min-w-0">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA] shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Email
                </span>
                <a
                  href={socialLinks.email.url}
                  className="text-sm font-mono text-[#F4F4F5] hover:text-[#F59E0B] transition-colors truncate"
                >
                  {profileData.email}
                </a>
              </div>
            </div>

            <div
              data-contact-reveal
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 bg-[#111318] border border-white/15 hover:border-[#F59E0B]/60 text-[#F4F4F5] hover:text-[#F59E0B] font-mono text-xs uppercase tracking-wider px-3.5 py-2.5 rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span className="text-[#F59E0B]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>

              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#111318] border border-white/10 hover:border-[#F59E0B]/50 text-[#A1A1AA] hover:text-[#F59E0B] font-mono text-xs uppercase tracking-wider px-3.5 py-2.5 rounded-lg transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GITHUB
              </a>

              <a
                href={socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#111318] border border-white/10 hover:border-[#F59E0B]/50 text-[#A1A1AA] hover:text-[#F59E0B] font-mono text-xs uppercase tracking-wider px-3.5 py-2.5 rounded-lg transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LINKEDIN
              </a>

              <a
                href={socialLinks.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#111318] border border-white/10 hover:border-[#F59E0B]/50 text-[#A1A1AA] hover:text-[#F59E0B] font-mono text-xs uppercase tracking-wider px-3.5 py-2.5 rounded-lg transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                RESUME
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Intent-Chip Form / 3D Flip Dispatch Receipt */}
          <div
            data-contact-reveal
            className="lg:col-span-7 min-w-0 w-full [perspective:1200px]"
          >
            <div
              ref={cardRef}
              className="w-full max-w-full box-border bg-[#111318] border border-white/10 rounded-2xl p-5 sm:p-7"
            >
              {status === "success" && receipt ? (
                <div className="space-y-6">
                  {/* Receipt Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                        Dispatch Receipt
                      </p>
                      <p className="mt-1 font-mono text-sm font-semibold text-[#F4F4F5]">
                        {receipt.refCode}
                      </p>
                    </div>

                    <span
                      ref={stampRef}
                      className="font-mono text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-md border-2 border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                    >
                      DELIVERED
                    </span>
                  </div>

                  {/* Dashed Tear-Line Separator */}
                  <div className="border-t border-dashed border-white/15" />

                  {/* Serialized Ledger Summary */}
                  <div className="divide-y divide-white/10 text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        Sender
                      </span>
                      <span className="font-medium text-[#F4F4F5] text-right">
                        {receipt.senderName}
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        Topic / Role
                      </span>
                      <span className="font-medium text-[#F4F4F5] text-right">
                        {receipt.topic}
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        Destination
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-[#F59E0B] text-right break-all">
                        {profileData.email}
                      </span>
                    </div>

                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        Dispatched At
                      </span>
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        {receipt.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* Dashed Tear-Line Separator */}
                  <div className="border-t border-dashed border-white/15" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs sm:text-sm text-[#A1A1AA]">
                      {feedback || `Sent to ${profileData.email}`}
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 bg-[#0A0B0D] border border-white/15 hover:border-[#F59E0B]/60 text-[#F4F4F5] hover:text-[#F59E0B] font-mono text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-colors shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* 1-Click Inquiry Type Chips */}
                  <div className="pb-4 mb-5 border-b border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                        Inquiry Type
                      </span>
                      <span className="font-mono text-[11px] text-white/40">
                        1-click topic fill
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((item) => {
                        const isSelected = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleSelectInquiry(item)}
                            className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-colors duration-200 ${
                              isSelected
                                ? "bg-[#F59E0B] text-[#0A0B0D] border-[#F59E0B] font-semibold"
                                : "bg-[#0A0B0D] text-[#A1A1AA] border-white/10 hover:border-white/25 hover:text-[#F4F4F5]"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="min-w-0">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Rivera"
                          className="w-full box-border rounded-xl bg-[#0A0B0D] border border-white/10 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
                        />
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full box-border rounded-xl bg-[#0A0B0D] border border-white/10 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1.5"
                      >
                        Topic / Role (Optional)
                      </label>
                      <input
                        id="contact-topic"
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Full-Stack Role, GenAI Engineering, or Project Inquiry"
                        className="w-full box-border rounded-xl bg-[#0A0B0D] border border-white/10 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief note about the role, timeline, or project..."
                        className="w-full box-border rounded-xl bg-[#0A0B0D] border border-white/10 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-white/25 focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                      />
                    </div>

                    {status === "error" && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200 space-y-1.5">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#F59E0B]" />
                          <span>{feedback}</span>
                        </div>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] underline underline-offset-4 hover:text-amber-300"
                        >
                          Open in your email client ({profileData.email}) →
                        </a>
                      </div>
                    )}

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="inline-flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#0A0B0D] font-mono text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {status === "sending" ? "SENDING..." : "SEND MESSAGE"}
                      </button>

                      <a
                        href={socialLinks.email.url}
                        className="font-mono text-xs text-[#A1A1AA] hover:text-[#F59E0B] transition-colors truncate"
                      >
                        Or email {profileData.email} directly ↗
                      </a>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll-Scrubbed Editorial Band */}
      <div className="w-full overflow-hidden border-t border-white/10 mt-8 pt-4">
        <div
          ref={scrubBandRef}
          aria-hidden="true"
          className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.28em] text-white/25 text-center will-change-transform"
        >
          FULL-STACK ENGINEERING · GENAI WORKFLOWS · API SYSTEMS · IMMEDIATE
          JOINING · GUNTUR, INDIA
        </div>
      </div>
    </section>
  );
};
