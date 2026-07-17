"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Clock, Send, Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SocialIcon } from "@/components/social-icon";
import { person, social } from "@/lib/content";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [subject, setSubject] = useState("Job Opportunity");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORM_API_KEY;
    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Missing Web3Forms API key. Check your environment variables.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", subject);
    formData.append("from_name", "Kennedy Sithole Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json()) as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setStatus("success");
        form.reset();
        setSubject("Job Opportunity");
        return;
      }

      setStatus("error");
      setErrorMessage(data.message || "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email me directly.");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border bg-card p-7 sm:p-8"
      >
        <h2 className="mb-6 font-display text-xl font-semibold">
          Send a message
        </h2>

        {/* Honeypot — leave empty; bots often fill it */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              required
              placeholder="Your name"
              className="border-white/12 bg-background"
              disabled={status === "loading"}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="border-white/12 bg-background"
              disabled={status === "loading"}
            />
          </div>
        </div>

        <div className="mb-4 space-y-2">
          <Label htmlFor="subject">What&apos;s this about?</Label>
          <Select
            value={subject}
            onValueChange={(value) => {
              if (value) setSubject(value);
            }}
            disabled={status === "loading"}
          >
            <SelectTrigger
              id="subject"
              className="w-full border-white/12 bg-background"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Job Opportunity">Job Opportunity</SelectItem>
              <SelectItem value="Collaboration">Collaboration</SelectItem>
              <SelectItem value="General Inquiry">General Inquiry</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mb-6 space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={6}
            placeholder="Tell me a bit about the opportunity or project..."
            className="border-white/12 bg-background"
            disabled={status === "loading"}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full gap-2 sm:w-auto"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="size-4" />
              Send Message
            </>
          )}
        </Button>

        {status === "success" ? (
          <p className="mt-4 flex items-center gap-2 text-sm text-success">
            <CheckCircle2 className="size-4 shrink-0" />
            Message sent — I&apos;ll get back to you soon.
          </p>
        ) : null}

        {status === "error" ? (
          <p className="mt-4 text-sm text-red-400">{errorMessage}</p>
        ) : null}
      </form>

      <div className="space-y-5">
        <div className="rounded-2xl border border-border bg-card p-7">
          <div className="space-y-5">
            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-brand">
                <Mail className="size-4" />
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                  Email
                </p>
                <a
                  href={`mailto:${person.email}`}
                  className="text-sm transition-colors hover:text-brand"
                >
                  {person.email}
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-brand">
                <Phone className="size-4" />
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                  Phone
                </p>
                <a
                  href={`tel:${person.phone.replace(/\s/g, "")}`}
                  className="text-sm transition-colors hover:text-brand"
                >
                  {person.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-brand">
                <MapPin className="size-4" />
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                  Location
                </p>
                <p className="text-sm">{person.address}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-brand">
                <Clock className="size-4" />
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                  Hours
                </p>
                <p className="text-sm">{person.hours}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2.5">
            {social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={item.name}
                className="flex size-[38px] items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <SocialIcon name={item.name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
