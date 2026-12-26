"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Certification, certificationsData } from "@/content/certifications";

export function Certifications() {
  const [selected, setSelected] = useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = selected !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function moveSelection(direction: number) {
    setSelected((current) => {
      if (!current) return current;
      const count = certificationsData.length;
      const index = certificationsData.findIndex((cert) => cert.id === current.id);
      return certificationsData[(index + direction + count) % count];
    });
  }

  return (
    <section id="certifications" className="section-pad border-b hairline bg-surface text-copy">
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow accent-text">04 / Credentials</p></div>
          <div className="lg:col-span-8"><h2 className="section-title text-balance">Certifications <span className="accent-text font-serif font-normal italic">&amp; training.</span></h2></div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {certificationsData.map((cert) => (
            <button data-credential key={cert.id} onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(cert); }}
              className={"interactive group flex min-w-0 flex-col items-start gap-3 rounded-xl border hairline bg-page p-5 text-left sm:p-7 " + (cert.featured ? "border-t-4" : "")}
              style={cert.featured ? { borderTopColor: "rgb(var(--accent))" } : undefined}>
              <span className="eyebrow accent-text">{cert.featured && "Featured · "}{cert.context}</span>
              <strong className={"block font-semibold " + (cert.featured ? "text-2xl sm:text-3xl" : "text-xl")}>{cert.title}</strong>
              <span className="text-sm text-muted">{cert.issuer}{cert.issueDate && " · " + cert.issueDate}</span>
              <span className="flex flex-wrap gap-2">{cert.skillsVerified.map((skill) => <span key={skill} className="border hairline px-2 py-1 text-xs">{skill}</span>)}</span>
              <span className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold accent-text">{cert.document ? "View Certificate" : "Credential details"}<ArrowDownRight className="h-4 w-4" /></span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <dialog
          ref={dialogRef}
          className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-page p-4 text-copy sm:p-8"
          aria-labelledby="credential-title"
          onCancel={(event) => { event.preventDefault(); setSelected(null); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              moveSelection(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div className="flex items-center justify-between border-b hairline pb-4">
            <p className="eyebrow accent-text">Credential viewer</p>
            <button autoFocus onClick={() => setSelected(null)} aria-label="Close credential viewer" className="interactive grid h-12 w-12 place-items-center border hairline"><X /></button>
          </div>
          <div className="mx-auto grid w-full max-w-6xl place-items-center py-10">
            <div key={selected.id} className="credential-sheet w-full border hairline bg-surface p-5 sm:p-10">
              <div aria-live="polite" className="mb-8 max-w-4xl">
                <p className="eyebrow accent-text">{selected.context}</p>
                <h3 id="credential-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{selected.title}</h3>
                <p className="mt-4 text-muted">{selected.issuer}{selected.issueDate && " · " + selected.issueDate}</p>
              </div>
              {selected.document?.kind === "image" && (
                <Image src={selected.document.src} alt={selected.document.alt} width={selected.document.width} height={selected.document.height} sizes="(max-width: 767px) 90vw, 1000px" className="mx-auto mb-6 max-h-[70dvh] w-auto object-contain" />
              )}
              {selected.document?.kind === "pdf" && (
                <object data={selected.document.src} type="application/pdf" aria-label={selected.title + " PDF preview"} className="mb-4 hidden h-[65dvh] w-full md:block">
                  <p>PDF preview is unavailable in this browser.</p>
                </object>
              )}
              {!selected.document && <p className="mb-6 text-sm text-muted">Source document unavailable.</p>}
              {selected.recognitions && <div className="mb-6"><p className="font-semibold">Program recognitions</p><ul className="mt-2 list-disc pl-5 text-sm text-muted">{selected.recognitions.map((recognition) => <li key={recognition}>{recognition}</li>)}</ul></div>}
              <div className="mb-4 flex flex-wrap gap-4">
                {selected.document && <a href={selected.document.src} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-copy">Open original <ArrowUpRight className="h-4 w-4" /></a>}
                {selected.verificationUrl && <a href={selected.verificationUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-copy">Verify Credential <ArrowUpRight className="h-4 w-4" /></a>}
              </div>
              <div className="flex flex-wrap gap-2 border-t hairline pt-6">{selected.skillsVerified.map((skill) => <span key={skill} className="border hairline px-3 py-2 font-mono text-[10px] uppercase tracking-wider">{skill}</span>)}</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t hairline pt-4">
            <button onClick={() => moveSelection(-1)} className="interactive inline-flex min-h-11 items-center gap-2 font-mono text-xs"><ChevronLeft className="h-4 w-4" />Previous</button>
            <button onClick={() => moveSelection(1)} className="interactive inline-flex min-h-11 items-center gap-2 font-mono text-xs">Next<ChevronRight className="h-4 w-4" /></button>
          </div>
        </dialog>
      )}
    </section>
  );
}
