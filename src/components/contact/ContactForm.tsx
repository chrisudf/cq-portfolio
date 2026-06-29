"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

type Status = "idle" | "sending" | "ok" | "err";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error || "Transmission failed");
      }
      setStatus("ok");
      reset();
    } catch (e) {
      setStatus("err");
      setErrMsg(e instanceof Error ? e.message : "Transmission failed");
    }
  };

  if (status === "ok") {
    return (
      <div className="form-status ok">
        &gt; message transmitted ✓ — I&apos;ll get back to you soon.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" className="input" {...register("name")} placeholder="Your name" />
        {errors.name ? <span className="field-error">{errors.name.message}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          className="input"
          type="email"
          {...register("email")}
          placeholder="name@company.com"
        />
        {errors.email ? <span className="field-error">{errors.email.message}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="projectType">Project type</label>
        <select id="projectType" className="select" defaultValue="" {...register("projectType")}>
          <option value="">Select…</option>
          <option>Freelance project</option>
          <option>Technical consulting</option>
          <option>MVP build</option>
          <option>Other</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="budget">Budget</label>
        <select id="budget" className="select" defaultValue="" {...register("budget")}>
          <option value="">Select…</option>
          <option>&lt; $5k</option>
          <option>$5k–$15k</option>
          <option>$15k–$50k</option>
          <option>$50k+</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          className="textarea"
          {...register("message")}
          placeholder="What are you building?"
        />
        {errors.message ? <span className="field-error">{errors.message.message}</span> : null}
      </div>

      <div className="hp" aria-hidden>
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>

      {status === "err" ? <div className="form-status err">&gt; {errMsg}</div> : null}

      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Transmitting…" : "Transmit message →"}
      </button>
    </form>
  );
}
