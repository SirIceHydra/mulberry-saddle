"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { enquirySubjects, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "handoff" | "error";

const fieldClass =
  "w-full border-b border-plum-900/25 bg-transparent px-0 py-3 text-base text-plum-900 transition-colors duration-300 placeholder:text-bark/40 focus:border-plum-700 focus:outline-none";

export function EnquiryForm() {
  const params = useSearchParams();

  // Deep links such as /contact?subject=Livery%20%26%20stabling pre-fill the form.
  const requested = params.get("subject")?.toLowerCase();
  const initialSubject =
    enquirySubjects.find((option) => option.toLowerCase() === requested) ??
    enquirySubjects[0];

  const [subject, setSubject] = useState<string>(initialSubject);
  const [message, setMessage] = useState(params.get("message") ?? "");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setErrors({});
    setNotice("");
    setMailto("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setNotice(result.error ?? "Please check the highlighted fields.");
        setStatus("error");
        return;
      }

      if (result.delivered) {
        setStatus("sent");
        form.reset();
        setMessage("");
        return;
      }

      // No mail provider is wired up yet, so hand the visitor a pre-filled
      // message rather than pretending the enquiry was delivered.
      setStatus("handoff");
      setMailto(result.mailto ?? "");
      setNotice(
        "Almost there — open the message in your email app and press send. Everything you typed is already in it.",
      );
    } catch {
      setStatus("error");
      setNotice("Something went wrong. Please email us directly instead.");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-plum-700/20 bg-cream p-10 text-center">
        <h3 className="font-display text-3xl font-light text-plum-900">Thank you.</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-bark/75">
          Your enquiry is with the yard. We answer everything personally, usually
          within a working day — sooner if you have asked about a specific box.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-underline mt-8 text-[0.7rem] tracking-[0.22em] text-plum-700 uppercase"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow text-plum-600">
            Your name
          </label>
          <input id="name" name="name" autoComplete="name" className={cn(fieldClass, "mt-3")} placeholder="Jane Bekker" />
          {errors.name && <p className="mt-2 text-xs text-plum-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="eyebrow text-plum-600">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={cn(fieldClass, "mt-3")} placeholder="you@example.com" />
          {errors.email && <p className="mt-2 text-xs text-plum-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="eyebrow text-plum-600">
            Phone <span className="normal-case opacity-60">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={cn(fieldClass, "mt-3")} placeholder="082 000 0000" />
        </div>

        <div>
          <label htmlFor="subject" className="eyebrow text-plum-600">
            I&apos;m enquiring about
          </label>
          <select
            id="subject"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={cn(fieldClass, "mt-3 appearance-none rounded-none")}
          >
            {enquirySubjects.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow text-plum-600">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={cn(fieldClass, "mt-3 resize-none")}
          placeholder="Tell us about your horse, your riding, or the dates you have in mind."
        />
        {errors.message && <p className="mt-2 text-xs text-plum-600">{errors.message}</p>}
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? (
            <span className="inline-flex items-center gap-3">
              <Loader2 className="size-4 animate-spin" strokeWidth={1.5} />
              Sending
            </span>
          ) : (
            "Send enquiry"
          )}
        </Button>
        <a href={`mailto:${site.email}`} className="link-underline py-2 text-sm text-bark/70">
          or email {site.email}
        </a>
      </div>

      {status === "handoff" && mailto && (
        <a
          href={mailto}
          className="inline-flex items-center justify-center gap-3 bg-plum-700 px-8 py-4 font-sans text-[0.7rem] font-medium tracking-[0.24em] text-cream uppercase transition-colors duration-500 ease-luxe hover:bg-plum-900"
        >
          Open in your email app
        </a>
      )}

      {notice && (
        <p
          role="status"
          className={cn(
            "text-sm",
            status === "error" ? "text-plum-600" : "text-bark/75",
          )}
        >
          {notice}
        </p>
      )}
    </form>
  );
}
