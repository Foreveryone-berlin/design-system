"use client";

import { useRef, useState, type FormEvent } from "react";

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

type Field = {
  key: string;
  label: string;
  type?: "text" | "email" | "textarea";
  autoComplete?: string;
  maxLength: number;
  empty?: string;
};

const FIELDS: Field[] = [
  { key: "name", label: "Name", autoComplete: "name", maxLength: 100, empty: "Enter your name." },
  { key: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254, empty: "Enter your email address." },
  { key: "subject", label: "Subject", maxLength: 150 },
  { key: "message", label: "Message", type: "textarea", maxLength: 2000, empty: "Write your message." },
];

function problem(field: Field, value: string) {
  const text = value.trim();
  if (!text) return field.empty ?? "";
  if (text.length > field.maxLength) return `Use ${field.maxLength} characters or fewer.`;
  if (field.type === "email" && !EMAIL.test(text)) {
    return "Enter a full email address, like name@example.com.";
  }
  return "";
}

/**
 * Demo only: nothing is sent, stored, logged or shown back. The fields have no
 * `name`, so even a submit before the script loads puts no entry in the URL.
 * Checks on submit, then again while the reader corrects a marked field.
 */
export function ContactForm({ id }: { id: string }) {
  const controls = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const field of FIELDS) {
      const text = problem(field, controls.current[field.key]?.value ?? "");
      if (text) next[field.key] = text;
    }
    setErrors(next);
    const first = FIELDS.find((field) => next[field.key]);
    setSent(!first);
    if (first) controls.current[first.key]?.focus();
    else event.currentTarget.reset();
  }

  function onChange(field: Field, value: string) {
    setSent(false);
    if (errors[field.key]) {
      setErrors({ ...errors, [field.key]: problem(field, value) });
    }
  }

  return (
    <form className="fe-form" noValidate onSubmit={onSubmit}>
      {FIELDS.map((field) => {
        const error = errors[field.key];
        const props = {
          id: `${id}-${field.key}`,
          ref: (node: HTMLInputElement | HTMLTextAreaElement | null) => {
            controls.current[field.key] = node;
          },
          className: `fe-input${error ? " fe-input--error" : ""}`,
          autoComplete: field.autoComplete,
          maxLength: field.maxLength,
          required: Boolean(field.empty),
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-${field.key}-error` : undefined,
          onChange: (event: { target: { value: string } }) => onChange(field, event.target.value),
        };
        return (
          <div className="fe-input-group" key={field.key}>
            <label className="fe-label" htmlFor={props.id}>
              {field.label}
              {field.empty ? " *" : ""}
            </label>
            {field.type === "textarea" ? (
              <textarea rows={4} {...props} />
            ) : (
              <input type={field.type ?? "text"} {...props} />
            )}
            {error ? (
              <p id={props["aria-describedby"]} className="fe-input-error-msg">{error}</p>
            ) : null}
          </div>
        );
      })}
      <button type="submit" className="fe-btn-primary">Send</button>
      <div role="status">
        {sent ? (
          <p className="fe-form-message fe-form-message--success">
            Thank you. We will get back to you soon.
          </p>
        ) : null}
      </div>
    </form>
  );
}
