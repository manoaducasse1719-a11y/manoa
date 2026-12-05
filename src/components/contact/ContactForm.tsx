"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import {
  contactSubjects,
  readContactForm,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-schema";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-base text-ink placeholder:text-taupe/70 transition-colors focus:border-gold focus:ring-0 focus:outline-none aria-invalid:border-red-700";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Les erreurs serveur priment, puis celles calculées localement.
  const errors: ContactErrors = { ...(state.status === "error" ? state.errors : {}), ...clientErrors };

  useEffect(() => {
    if (state.status === "success") {
      setClientErrors({});
      setTouched(false);
      statusRef.current?.focus();
    }
  }, [state]);

  const revalidate = () => {
    if (!touched || !formRef.current) return;
    setClientErrors(validateContact(readContactForm(new FormData(formRef.current))));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const found = validateContact(readContactForm(new FormData(e.currentTarget)));
    setTouched(true);
    setClientErrors(found);
    if (Object.keys(found).length > 0) {
      e.preventDefault();
      const first = Object.keys(found)[0] as ContactField;
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  };

  const fieldProps = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const errorText = (name: ContactField) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 text-xs text-red-700">
        {errors[name]}
      </p>
    ) : null;

  const label = (name: ContactField, text: string, optional = false) => (
    <label htmlFor={`contact-${name}`} className="text-[0.68rem] tracking-[0.2em] text-taupe uppercase">
      {text}
      {optional ? <span className="normal-case tracking-normal"> (facultatif)</span> : <span aria-hidden="true" className="text-gold-dark"> *</span>}
    </label>
  );

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} onChange={revalidate} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          {label("name", "Nom & prénom")}
          <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={80} className={inputClass} placeholder="Marie Dupont" />
          {errorText("name")}
        </div>
        <div>
          {label("email", "E-mail")}
          <input {...fieldProps("email")} type="email" autoComplete="email" required maxLength={120} className={inputClass} placeholder="marie@exemple.fr" />
          {errorText("email")}
        </div>
        <div>
          {label("phone", "Téléphone", true)}
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" className={inputClass} placeholder="06 12 34 56 78" />
          {errorText("phone")}
        </div>
        <div>
          {label("subject", "Motif")}
          <select {...fieldProps("subject")} required defaultValue={contactSubjects[0]} className={`${inputClass} cursor-pointer`}>
            {contactSubjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errorText("subject")}
        </div>
      </div>

      <div>
        {label("message", "Votre message")}
        <textarea
          {...fieldProps("message")}
          required
          rows={5}
          maxLength={2000}
          className={`${inputClass} resize-y`}
          placeholder="Prestation souhaitée, disponibilités, questions…"
        />
        {errorText("message")}
      </div>

      {/* Champ piège anti-spam, masqué aux humains */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Ne pas remplir</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            required
            className="mt-1 size-4 shrink-0 cursor-pointer accent-ink"
          />
          <label htmlFor="contact-consent" className="text-sm leading-relaxed text-taupe">
            J&apos;accepte que mes données soient utilisées uniquement pour répondre à ma demande.
            <span aria-hidden="true" className="text-gold-dark"> *</span>
          </label>
        </div>
        {errorText("consent")}
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-taupe">
          <span aria-hidden="true" className="text-gold-dark">*</span> Champs obligatoires
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-3 bg-ink px-10 py-4 text-[0.72rem] font-medium tracking-[0.24em] text-ivory uppercase transition-colors duration-500 hover:bg-gold-dark disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "success" && (
          <p className="border border-gold/50 bg-sand px-5 py-4 text-sm text-ink">
            <span className="mr-2 text-gold-dark" aria-hidden="true">✓</span>
            {state.message}
          </p>
        )}
        {state.status === "error" && Object.keys(clientErrors).length === 0 && state.message && (
          <p className="border border-red-700/30 bg-red-50 px-5 py-4 text-sm text-red-800">{state.message}</p>
        )}
      </div>
    </form>
  );
}
