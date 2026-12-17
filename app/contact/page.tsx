"use client"

import { useState } from "react"
import { Check, Copy, Loader2 } from "lucide-react"
import { contactSchema, fieldErrors, type ContactField } from "@/lib/contact"
import { profile } from "@/content/site"

const EMAIL = profile.email
const TOPICS = ["Website", "Mobile app", "Game", "Something else"]

type Field = ContactField
type Status = "idle" | "sending" | "sent" | "error"

function Input({
  id, label, value, error, onChange, type = "text", multiline, autoComplete,
}: {
  id: Field; label: string; value: string; error?: string; onChange: (value: string) => void
  type?: string; multiline?: boolean; autoComplete?: string
}) {
  const cls = `w-full border-0 border-b bg-transparent px-0 py-3 text-2xl tracking-tight text-paper outline-none transition-colors focus:border-paper md:text-3xl ${
    error ? "border-red-400/70" : "border-paper/20"
  }`
  const shared = {
    id, name: id, value, autoComplete,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: cls,
  }
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block">{label}</label>
      {multiline ? (
        <textarea {...shared} rows={3} onChange={(e) => onChange(e.target.value)} className={cls + " resize-none"} />
      ) : (
        <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", subject: "", message: "" })
  const [topic, setTopic] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [serverMessage, setServerMessage] = useState("")
  const [copied, setCopied] = useState(false)

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error))
      return
    }
    setErrors({})
    setStatus("sending")
    setServerMessage("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, subject: topic ? `[${topic}] ${parsed.data.subject}` : parsed.data.subject }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) {
        setStatus("sent")
        return
      }
      if (Array.isArray(data.errors)) {
        const next: Partial<Record<Field, string>> = {}
        data.errors.forEach((err: { field: Field; message: string }) => (next[err.field] = err.message))
        setErrors(next)
      }
      setServerMessage(data.message || "Something went wrong. Please try again.")
      setStatus("error")
    } catch {
      setServerMessage(`Couldn't reach the server. You can email me directly at ${EMAIL}.`)
      setStatus("error")
    }
  }

  return (
    <div className="page pb-40 pt-28 md:pt-36">
      <h1 className="text-[16vw] font-semibold leading-[0.82] tracking-[-0.06em] md:text-[10vw]">
        Let&apos;s make
        <br />
        <span className="ital">something.</span>
      </h1>

      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">
        <aside className="md:col-span-4">
          <p className="label mb-3">Email</p>
          <div className="flex items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="break-all text-xl font-medium hover:text-signal">{EMAIL}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address" className="rounded-full border border-line p-2 text-dim hover:text-paper">
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
          <p className="label mb-3 mt-10">Based in</p>
          <p className="text-dim">{profile.location}. Happy to work remotely with anyone, anywhere.</p>
          <p className="label mb-3 mt-10">Elsewhere</p>
          <ul className="space-y-2">
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-dim hover:text-paper">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="md:col-span-8">
          {status === "sent" ? (
            <div className="border-t border-line pt-10">
              <p className="label text-signal">Received</p>
              <h2 className="mt-3 text-6xl font-semibold tracking-[-0.04em]">Message <span className="ital">sent</span></h2>
              <p className="mt-3 text-dim">Thanks — I&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <fieldset>
                <legend className="label mb-3">What&apos;s it about?</legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={topic === t}
                      onClick={() => setTopic(topic === t ? null : t)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        topic === t ? "border-paper bg-paper text-ink" : "border-line text-dim hover:border-paper hover:text-paper"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-7 md:grid-cols-2">
                <Input id="name" label="Your name" value={values.name} error={errors.name} onChange={set("name")} autoComplete="name" />
                <Input id="email" label="Email" type="email" value={values.email} error={errors.email} onChange={set("email")} autoComplete="email" />
              </div>
              <Input id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={set("subject")} />
              <Input id="message" label="Tell me about your project" value={values.message} error={errors.message} onChange={set("message")} multiline />
              {status === "error" && serverMessage && (
                <p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">{serverMessage}</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-3 rounded-full bg-paper px-8 py-4 text-lg font-medium text-ink transition-colors hover:bg-signal disabled:opacity-60"
              >
                {status === "sending" && <Loader2 size={16} className="animate-spin" />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
