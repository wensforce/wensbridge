"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

const schema = z.object({
  name:     z.string().min(2, "Please enter your full name"),
  phone:    z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email:    z.string().email("Enter a valid email address"),
  city:     z.string().min(1, "Please select your city"),
  interest: z.string().min(1, "Please select your area of interest"),
  message:  z.string().min(10, "Please provide a brief message (min. 10 characters)"),
});

type FormData = z.infer<typeof schema>;

const CITIES    = ["Mumbai", "Vasai / Virar", "Pune", "Navi Mumbai", "Thane", "Other"];
const INTERESTS = [
  "Plotted Development",
  "Residential Apartment",
  "Land Advisory",
  "Title Diligence",
  "NRI Property Services",
  "Society Redevelopment",
  "General Inquiry",
];

interface FieldProps {
  label:       string;
  error?:      string;
  required?:   boolean;
  children:    React.ReactNode;
  htmlFor:     string;
}

function Field({ label, error, required, children, htmlFor }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-sm font-medium text-neutral-700">
        {label}
        {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-600 flex items-center gap-1" id={`${htmlFor}-error`} role="alert">
          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full px-3.5 py-2.5 text-sm rounded-lg border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";

const errorInputClass = "border-red-300 focus:ring-red-100 focus:border-red-400";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
        <div className="w-14 h-14 rounded-full bg-success-light flex items-center justify-center">
          <CheckCircle className="w-7 h-7 text-success" aria-hidden="true" />
        </div>
        <h3 className="font-display font-bold text-xl text-primary">Message Received</h3>
        <p className="text-sm text-neutral-600 max-w-xs">
          Thank you for reaching out. A member of our team will contact you within one business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact inquiry form"
      className="space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full Name" htmlFor="name" error={errors.name?.message} required>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Rahul Sharma"
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            className={`${inputClass} ${errors.name ? errorInputClass : ""}`}
            {...register("name")}
          />
        </Field>

        <Field label="Mobile Number" htmlFor="phone" error={errors.phone?.message} required>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="9876543210"
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={!!errors.phone}
            className={`${inputClass} ${errors.phone ? errorInputClass : ""}`}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field label="Email Address" htmlFor="email" error={errors.email?.message} required>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="rahul@example.com"
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={!!errors.email}
          className={`${inputClass} ${errors.email ? errorInputClass : ""}`}
          {...register("email")}
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Your City" htmlFor="city" error={errors.city?.message} required>
          <select
            id="city"
            aria-describedby={errors.city ? "city-error" : undefined}
            aria-invalid={!!errors.city}
            className={`${inputClass} ${errors.city ? errorInputClass : ""}`}
            {...register("city")}
            defaultValue=""
          >
            <option value="" disabled>Select city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Area of Interest" htmlFor="interest" error={errors.interest?.message} required>
          <select
            id="interest"
            aria-describedby={errors.interest ? "interest-error" : undefined}
            aria-invalid={!!errors.interest}
            className={`${inputClass} ${errors.interest ? errorInputClass : ""}`}
            {...register("interest")}
            defaultValue=""
          >
            <option value="" disabled>Select interest</option>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message} required>
        <textarea
          id="message"
          rows={4}
          placeholder="Brief description of what you're looking for…"
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          className={`${inputClass} resize-none ${errors.message ? errorInputClass : ""}`}
          {...register("message")}
        />
      </Field>

      {status === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-center gap-2" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <p className="text-xs text-neutral-400">
        By submitting this form you agree to our{" "}
        <a href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</a>.
        We do not share your details with third parties.
      </p>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-sm"
        aria-busy={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
