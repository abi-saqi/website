"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogoMark } from "@/components/brand/logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const industriesList = [
  "Banking & Financial Services",
  "Insurance",
  "Healthcare",
  "Retail & D2C",
  "Automotive",
  "Real Estate",
  "Education",
  "Travel & Hospitality",
  "Telecom & Media",
  "Technology / SaaS",
  "Other",
];
const sizes = ["1–50", "51–200", "201–1,000", "1,001–5,000", "5,000+"];
const interestsList = [
  "AI chat agents",
  "Voice AI",
  "WhatsApp & RCS",
  "Journeys & campaigns",
  "Customer data platform",
  "Shared inbox",
  "Pipeline & routing",
  "Analytics",
];
const codes = ["+91", "+971", "+966", "+65", "+62", "+60", "+44", "+1", "+61"];
const freeDomains = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
  "rediffmail.com",
  "aol.com",
  "live.com",
];

type Field = "name" | "email" | "company" | "industry" | "phone" | "consent";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";
export type LeadIntent = "demo" | "sales";

type Values = {
  name: string;
  email: string;
  company: string;
  role: string;
  industry: string;
  companySize: string;
  phoneCode: string;
  phone: string;
  message: string;
  consent: boolean;
};

function validate(v: Values): Errors {
  const e: Errors = {};
  const email = v.email.trim().toLowerCase();
  const phone = v.phone.replace(/[\s-]/g, "");
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email address.";
  else if (freeDomains.includes(email.split("@")[1] ?? "")) e.email = "Please use your work email.";
  if (v.company.trim().length < 2) e.company = "Please enter your company name.";
  if (!v.industry) e.industry = "Please select your industry.";
  if (phone && !/^\d{7,14}$/.test(phone)) e.phone = "Please enter a valid phone number.";
  if (!v.consent) e.consent = "Please accept to continue.";
  return e;
}

const initial: Values = {
  name: "",
  email: "",
  company: "",
  role: "",
  industry: "",
  companySize: "",
  phoneCode: "+91",
  phone: "",
  message: "",
  consent: false,
};

export function LeadForm({
  intent = "demo",
  compact = false,
}: {
  intent?: LeadIntent;
  compact?: boolean;
}) {
  const id = useId();
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [interests, setInterests] = useState<string[]>([]);
  const [honey, setHoney] = useState("");

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((cur) => ({ ...cur, [k]: val }));
    if (k in errors) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const errs = Object.fromEntries(Object.entries(validate(v)).filter(([, m]) => m)) as Errors;
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    const body = new URLSearchParams({
      "bot-field": honey,
      page: window.location.pathname,
      intent,
      name: v.name.trim(),
      email: v.email.trim(),
      company: v.company.trim(),
      role: v.role.trim(),
      industry: v.industry,
      companySize: v.companySize,
      interests: interests.join(", "),
      phone: v.phone ? `${v.phoneCode} ${v.phone}` : "",
      message: v.message.trim(),
      consent: "yes",
    });
    try {
      const res = await fetch("/api/lead.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center px-4 py-14 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent text-primary">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Thank you — we&apos;re on it.</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          A Saqi solutions specialist will reach out within one business day to{" "}
          {intent === "demo" ? "schedule your demo" : "discuss your requirements"}.
        </p>
      </div>
    );
  }

  const err = (k: Field) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-xs font-medium text-destructive">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: Field) => ({
    id: `${id}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4">
      <div className="hidden" aria-hidden>
        <label>
          Leave this empty
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-name`} className="mb-2">
            Full name *
          </Label>
          <Input
            {...a11y("name")}
            autoComplete="name"
            placeholder="Priya Sharma"
            value={v.name}
            onChange={(e) => set("name", e.target.value)}
          />
          {err("name")}
        </div>
        <div>
          <Label htmlFor={`${id}-email`} className="mb-2">
            Work email *
          </Label>
          <Input
            {...a11y("email")}
            type="email"
            autoComplete="email"
            placeholder="priya@company.com"
            value={v.email}
            onChange={(e) => set("email", e.target.value)}
          />
          {err("email")}
        </div>
        <div>
          <Label htmlFor={`${id}-company`} className="mb-2">
            Company *
          </Label>
          <Input
            {...a11y("company")}
            autoComplete="organization"
            placeholder="Company name"
            value={v.company}
            onChange={(e) => set("company", e.target.value)}
          />
          {err("company")}
        </div>
        <div>
          <Label htmlFor={`${id}-role`} className="mb-2">
            Job title
          </Label>
          <Input
            id={`${id}-role`}
            autoComplete="organization-title"
            placeholder="Head of Growth"
            value={v.role}
            onChange={(e) => set("role", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor={`${id}-industry`} className="mb-2">
            Industry *
          </Label>
          <Select value={v.industry} onValueChange={(val) => set("industry", val)}>
            <SelectTrigger {...a11y("industry")}>
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industriesList.map((i) => (
                <SelectItem key={i} value={i}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {err("industry")}
        </div>
        <div>
          <Label htmlFor={`${id}-size`} className="mb-2">
            Company size
          </Label>
          <Select value={v.companySize} onValueChange={(val) => set("companySize", val)}>
            <SelectTrigger id={`${id}-size`}>
              <SelectValue placeholder="Employees" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-[13px] font-medium">What are you interested in?</legend>
        <div className="flex flex-wrap gap-2">
          {interestsList.map((it) => {
            const on = interests.includes(it);
            return (
              <button
                key={it}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  setInterests((cur) => (on ? cur.filter((x) => x !== it) : [...cur, it]))
                }
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  on
                    ? "border-primary bg-accent text-accent-foreground"
                    : "border-input text-muted-foreground hover:border-primary/50 hover:text-foreground",
                )}
              >
                {it}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <Label htmlFor={`${id}-phone`} className="mb-2">
          Phone
        </Label>
        <div className="flex gap-2">
          <Select value={v.phoneCode} onValueChange={(val) => set("phoneCode", val)}>
            <SelectTrigger aria-label="Country code" className="w-24 shrink-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {codes.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            {...a11y("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="98765 43210"
            value={v.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
        {err("phone")}
      </div>

      {!compact && (
        <div>
          <Label htmlFor={`${id}-msg`} className="mb-2">
            How can we help?
          </Label>
          <Textarea
            id={`${id}-msg`}
            rows={3}
            placeholder="Tell us about your channels, volumes and goals"
            value={v.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </div>
      )}

      <div>
        <div className="flex items-start gap-2.5">
          <Checkbox
            {...a11y("consent")}
            checked={v.consent}
            onCheckedChange={(c) => set("consent", c === true)}
            className="mt-0.5"
          />
          <Label
            htmlFor={`${id}-consent`}
            className="block font-normal leading-snug text-muted-foreground"
          >
            I agree to be contacted by Saqi.ai about this request. We never share your details.
          </Label>
        </div>
        {err("consent")}
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm"
        >
          Something went wrong sending your request. Please try again, or email{" "}
          <a className="font-semibold text-primary underline" href={`mailto:${site.salesEmail}`}>
            {site.salesEmail}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="mt-1 w-full">
        {status === "submitting" ? (
          <>
            <LogoMark animate="spin" className="size-5" /> Sending…
          </>
        ) : (
          <>
            {intent === "demo" ? "Book my demo" : "Contact sales"} <ArrowRight aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
}
