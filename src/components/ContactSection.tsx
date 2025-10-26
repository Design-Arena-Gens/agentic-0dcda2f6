"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState, useCallback } from "react";
import clsx from "clsx";

type ContactSectionProps = {
  onSuccess: () => void;
  alreadyCompleted: boolean;
};

type FormState = {
  name: string;
  email: string;
  message: string;
};

const defaultState: FormState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactSection({ onSuccess, alreadyCompleted }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(defaultState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setStatus("submitting");
      setFeedback("");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        setStatus("success");
        setFeedback("Message sent! Expect a follow-up soon.");
        setForm(defaultState);
        if (!alreadyCompleted) {
          onSuccess();
        }
      } catch (error) {
        console.error(error);
        setStatus("error");
        setFeedback("Something went wrong. Please try again in a moment.");
      }
    },
    [alreadyCompleted, form, onSuccess],
  );

  return (
    <section id="contact" className="glass-panel border border-white/10 p-8">
      <div className="mb-6">
        <h2 className="text-3xl font-heading font-semibold text-slate-50">Initiate Collaboration</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Have an opportunity in mind? Send a message and unlock the final quest badge. All responses reach Umer directly
          and are met with enthusiasm.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
        className="grid gap-6"
        noValidate
        aria-live="polite"
      >
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-slate-200">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={handleChange}
            className="focus-ring rounded-xl border border-white/10 bg-surfaceAlt/80 px-4 py-3 text-slate-100 placeholder:text-slate-500"
            placeholder="How should we address you?"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-slate-200">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="focus-ring rounded-xl border border-white/10 bg-surfaceAlt/80 px-4 py-3 text-slate-100 placeholder:text-slate-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="message" className="text-sm font-semibold text-slate-200">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={10}
            value={form.message}
            onChange={handleChange}
            className="focus-ring resize-none rounded-xl border border-white/10 bg-surfaceAlt/80 px-4 py-3 text-slate-100 placeholder:text-slate-500"
            placeholder="Share your vision and we will craft the next quest together."
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={clsx(
              "focus-ring inline-flex items-center gap-3 rounded-full border border-indigoAccent/50 bg-indigoAccent/20 px-6 py-3 text-sm font-semibold text-indigo-100 transition",
              "hover:bg-indigoAccent/30",
              status === "submitting" && "cursor-not-allowed opacity-70",
            )}
          >
            {status === "submitting" ? "Sending..." : alreadyCompleted ? "Message Sent" : "Send Transmission"}
            <span aria-hidden>📡</span>
          </button>
          <p className="text-xs text-slate-400">
            Secure & private — data is handled via a Next.js API endpoint for peace of mind.
          </p>
        </div>

        {feedback && (
          <p
            role="status"
            className={clsx(
              "rounded-xl border px-4 py-3 text-sm",
              status === "success"
                ? "border-indigoAccent/40 bg-indigoAccent/15 text-indigo-100"
                : "border-red-400/40 bg-red-500/10 text-red-200",
            )}
          >
            {feedback}
          </p>
        )}
      </form>
    </section>
  );
}
