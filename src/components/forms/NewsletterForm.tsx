"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Loader2, CheckCircle } from "lucide-react";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

interface NewsletterFormProps {
  variant?: "inline" | "stacked";
  placeholder?: string;
}

export function NewsletterForm({
  variant = "inline",
  placeholder = "Your email address",
}: NewsletterFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 text-sm text-success font-medium">
        <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        You&apos;re subscribed! We&apos;ll send you our market insights monthly.
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <label htmlFor="newsletter-email-stacked" className="sr-only">Email address</label>
        <input
          id="newsletter-email-stacked"
          type="email"
          placeholder={placeholder}
          autoComplete="email"
          aria-describedby={errors.email ? "newsletter-error-stacked" : undefined}
          aria-invalid={!!errors.email}
          className="w-full px-4 py-2.5 text-sm rounded-lg border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          {...register("email")}
        />
        {errors.email && (
          <p id="newsletter-error-stacked" className="text-xs text-red-600" role="alert">
            {errors.email.message}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light disabled:opacity-60 transition-colors text-sm"
        >
          {status === "loading" ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Mail className="w-4 h-4" aria-hidden="true" />
          )}
          Subscribe to Insights
        </button>
        {status === "error" && (
          <p className="text-xs text-red-600" role="alert">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    );
  }

  // Inline variant
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="flex gap-2">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder={placeholder}
            autoComplete="email"
            aria-describedby={errors.email ? "newsletter-error" : undefined}
            aria-invalid={!!errors.email}
            className="w-full h-11 px-4 text-sm rounded-lg border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            {...register("email")}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 px-5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-60 transition-colors text-sm whitespace-nowrap flex items-center gap-2"
          aria-label="Subscribe to newsletter"
        >
          {status === "loading" ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            "Subscribe"
          )}
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-error" className="text-xs text-red-600 mt-1.5" role="alert">
          {errors.email.message}
        </p>
      )}
      {status === "error" && (
        <p className="text-xs text-red-600 mt-1.5" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
