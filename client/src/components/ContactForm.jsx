import { useId, useRef, useState } from "react";
import { validateContact, REASONS, CONTACT_TIMES } from "../../../server/validate.js";
import { postJSON } from "../api.js";

const EMPTY = { fullName: "", email: "", organization: "", reason: "", contactTime: "", message: "", consent: false };

const FIELDS = [
  ["fullName", "full-name"],
  ["email", "email"],
  ["organization", "organization"],
  ["reason", "reason"],
  ["contactTime", "time-0"],
  ["message", "message"],
  ["consent", "consent"],
];

// Checked in the browser with the same rules the server uses,
// then sent to POST /api/messages, which checks again and saves it in SQLite.
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState({ kind: "idle" });
  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const uid = useId();

  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validateContact(next));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setAttempted(true);
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }

    setStatus({ kind: "sending" });
    const { ok, status: code, data } = await postJSON("/api/messages", values);
    if (ok) {
      setStatus({ kind: "sent" });
      setValues(EMPTY);
      setAttempted(false);
      setErrors({});
      setTimeout(() => successRef.current?.focus(), 0);
    } else if (code === 400 && data.errors) {
      setErrors(data.errors);
      setStatus({ kind: "idle" });
      setTimeout(() => summaryRef.current?.focus(), 0);
    } else {
      setStatus({ kind: "failed", message: data.error || "Something went wrong. Please try again." });
      setTimeout(() => summaryRef.current?.focus(), 0);
    }
  };

  const errorList = FIELDS.filter(([name]) => errors[name]);
  const describedBy = (...ids) => ids.filter(Boolean).join(" ") || undefined;
  const err = (name) => (errors[name] ? `${name}-error` : null);

  return (
    <section className="panel" aria-labelledby={`${uid}-heading`}>
      <h2 id={`${uid}-heading`}>Send me a message</h2>

      {(errorList.length > 0 || status.kind === "failed") && (
        <div className="form-summary" tabIndex={-1} ref={summaryRef}>
          <h3>{status.kind === "failed" ? "Your message wasn't sent" : "Please fix the following:"}</h3>
          {status.kind === "failed" ? (
            <p>{status.message}</p>
          ) : (
            <ul>
              {errorList.map(([name, focusId]) => (
                <li key={name}>
                  <a
                    href={`#${focusId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(focusId)?.focus();
                    }}
                  >
                    {errors[name]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {status.kind === "sent" && (
        <div className="form-summary success" tabIndex={-1} ref={successRef}>
          <h3>Thanks! Your message was sent.</h3>
          <p>It was saved to the site's database. I'll get back to you by email.</p>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate>
        <div className="form-row-split">
          <div className="form-row">
            <label htmlFor="full-name">
              Full name <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <input
              type="text" id="full-name" name="fullName" autoComplete="name" required aria-required="true"
              value={values.fullName} onChange={(e) => update("fullName", e.target.value)}
              aria-invalid={errors.fullName ? true : undefined} aria-describedby={describedBy(err("fullName"))}
            />
            <span className="error-msg" id="fullName-error">{errors.fullName}</span>
          </div>
          <div className="form-row">
            <label htmlFor="email">
              Email address <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <span className="hint" id="email-hint">Example: name@company.com</span>
            <input
              type="email" id="email" name="email" autoComplete="email" required aria-required="true"
              value={values.email} onChange={(e) => update("email", e.target.value)}
              aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy("email-hint", err("email"))}
            />
            <span className="error-msg" id="email-error">{errors.email}</span>
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="organization">Company or organization</label>
          <input
            type="text" id="organization" name="organization" autoComplete="organization"
            value={values.organization} onChange={(e) => update("organization", e.target.value)}
            aria-invalid={errors.organization ? true : undefined} aria-describedby={describedBy(err("organization"))}
          />
          <span className="error-msg" id="organization-error">{errors.organization}</span>
        </div>

        <div className="form-row">
          <label htmlFor="reason">
            Reason for contacting <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <select
            id="reason" name="reason" required aria-required="true"
            value={values.reason} onChange={(e) => update("reason", e.target.value)}
            aria-invalid={errors.reason ? true : undefined} aria-describedby={describedBy(err("reason"))}
          >
            <option value="">Choose one</option>
            {REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <span className="error-msg" id="reason-error">{errors.reason}</span>
        </div>

        <div className="form-row">
          <fieldset className={errors.contactTime ? "has-error" : undefined} aria-describedby={describedBy(err("contactTime"))}>
            <legend>
              Best time to reach you <span className="required-mark" aria-hidden="true">*</span>
            </legend>
            {CONTACT_TIMES.map((t, i) => (
              <div className="choice" key={t}>
                <input
                  type="radio" id={`time-${i}`} name="contactTime" value={t}
                  checked={values.contactTime === t} onChange={() => update("contactTime", t)}
                />
                <label htmlFor={`time-${i}`}>{t}</label>
              </div>
            ))}
          </fieldset>
          <span className="error-msg" id="contactTime-error">{errors.contactTime}</span>
        </div>

        <div className="form-row">
          <label htmlFor="message">
            Message <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span className="hint" id="message-hint">At least 20 characters, up to 500.</span>
          <textarea
            id="message" name="message" maxLength={500} required aria-required="true"
            value={values.message} onChange={(e) => update("message", e.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message-hint", "char-count", err("message"))}
          />
          <span className="char-count" id="char-count">{values.message.length} / 500 characters</span>
          <span className="error-msg" id="message-error">{errors.message}</span>
        </div>

        <div className="form-row">
          <div className="choice">
            <input
              type="checkbox" id="consent" name="consent" required aria-required="true"
              checked={values.consent} onChange={(e) => update("consent", e.target.checked)}
              aria-invalid={errors.consent ? true : undefined} aria-describedby={describedBy(err("consent"))}
            />
            <label htmlFor="consent">
              I agree to be contacted at the email address above.{" "}
              <span className="required-mark" aria-hidden="true">*</span>
            </label>
          </div>
          <span className="error-msg" id="consent-error">{errors.consent}</span>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending..." : "Send message"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setValues(EMPTY);
              setErrors({});
              setAttempted(false);
              setStatus({ kind: "idle" });
            }}
          >
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
}