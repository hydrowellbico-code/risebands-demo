"use client";

import { useRef, useState } from "react";
import { CustomElement } from "@/components/listing/CustomElement";
import { IconError, IconSuccess, Spinner } from "@/components/listing/icons";
import { withBase } from "@/lib/base";

type Field = {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  autoComplete?: string;
  required?: boolean;
};

const ROW: Field[] = [
  { id: "ContactForm-field_row_fNxBGi-input1", name: "contact[Name]", label: "Name", type: "text", autoComplete: "name" },
  { id: "ContactForm-field_row_fNxBGi-input2", name: "contact[email]", label: "Email", type: "email", autoComplete: "email", required: true },
];
const PHONE: Field = { id: "ContactForm-field_row_f84rat-input1", name: "contact[Phone number]", label: "Phone number", type: "tel", autoComplete: "tel" };
const COMMENT: Field = { id: "ContactForm-textarea_NbxXax-textarea", name: "contact[Comment]", label: "Comment", type: "textarea" };

/** Shrine PRO `sections/contact-form.liquid` (home "Contact form"), submitted locally. */
export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get("contact[email]")?.toString().trim() ?? "";
    const next: Record<string, string> = {};
    if (!email) next["contact[email]"] = "Email can’t be blank.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next["contact[email]"] = "Email is invalid.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    window.setTimeout(() => {
      formRef.current?.reset();
      setStatus("sent");
    }, 500);
  };

  const renderField = (field: Field) => {
    const error = errors[field.name];
    const input =
      field.type === "textarea" ? (
        <textarea rows={10} id={field.id} className="text-area field__input" name={field.name} placeholder={field.label} />
      ) : (
        <input
          className="field__input"
          type={field.type}
          id={field.id}
          name={field.name}
          autoComplete={field.autoComplete}
          placeholder={field.label}
          aria-required={field.required || undefined}
          aria-invalid={error ? true : undefined}
          {...(field.type === "email" ? { autoCapitalize: "off", spellCheck: false } : {})}
          {...(field.type === "tel" ? { pattern: "[0-9\\-]*" } : {})}
        />
      );
    return (
      <div className="field-wrapper" data-required={field.required ? "true" : "false"} key={field.id}>
        <div className="field">
          {input}
          <label className={`${field.type === "textarea" ? "form__label " : ""}field__label`} htmlFor={field.id}>
            {field.label}
          </label>
        </div>
        <small className={`contact__field-error field-wrapper__error-msg ${error ? "" : "hidden"}`}>
          <span className="visually-hidden">Error</span>
          <span className="form__message">{error ?? "This field is required"}</span>
        </small>
      </div>
    );
  };

  const errorList = Object.entries(errors);

  return (
    <section className="shopify-section section">
      <div className="home-contact-scheme color-custom gradient content-for-grouping animate-section animate--shown always-display">
        <CustomElement tag="contact-form" className="contact page-width page-width--narrow home-contact-padding display-block" id="ContactForm-home">
          <h2
            className="title title-wrapper--no-top-margin heading center animate-item animate-item--child index-0 h1 title-with-highlight-1--color title-with-highlight-2--italic"
            style={{ "--hightlight-1--color": "#6d388b", "--hightlight-1--underline-thickness": "2px", "--hightlight-2--underline-thickness": "2px" } as React.CSSProperties}
            role="region"
            aria-label="Contact form"
          >
            Contact form
          </h2>
          <form ref={formRef} method="post" action={withBase("/contact#ContactForm")} id="ContactForm" className="isolate animate-item animate-item--child index-1" noValidate onSubmit={onSubmit}>
            {status === "sent" ? (
              <div className="contact-from__success-container">
                <h2 className="form-status form-status-list form__message" tabIndex={-1}>
                  <IconSuccess />
                  Thanks for contacting us. We&apos;ll get back to you as soon as possible.
                </h2>
              </div>
            ) : null}
            {errorList.length ? (
              <div className="contact-from__errors-container form__message">
                <h2 className="form__message" tabIndex={-1}>
                  <IconError />
                  Please adjust the following:
                </h2>
                <ul>
                  {errorList.map(([name, message]) => (
                    <li key={name}>
                      <a href={`#${ROW[1].id}`}>{message}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="contact__fields">{ROW.map(renderField)}</div>
            {renderField(PHONE)}
            {renderField(COMMENT)}
            <div className="contact__button">
              <button type="submit" className={`button button--full-width ${status === "sending" ? "loading" : ""}`} aria-disabled={status === "sending"}>
                Send
                <div className={`loading-overlay__spinner ${status === "sending" ? "" : "hidden"}`}>
                  <Spinner />
                </div>
              </button>
            </div>
          </form>
        </CustomElement>
      </div>
    </section>
  );
}
