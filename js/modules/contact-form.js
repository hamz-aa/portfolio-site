// Sends the contact form to Netlify Forms without leaving the page. Without
// this script the browser submits it normally and shows thank-you.html.
// The checks here only help the visitor. Nothing typed is logged or stored.
import { revealNow } from "./reveal.js";

const TIMEOUT_MS = 15000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BAD_EMAIL = "Enter a valid email address.";

// Message for each field, or an empty string when the value is fine.
const rules = {
  name: (value) => (value ? "" : "Please enter your name."),
  email: (value) => {
    if (!value) return "Please enter your email.";
    return EMAIL.test(value) ? "" : BAD_EMAIL;
  },
  message: (value) => (value ? "" : "Please write a short message."),
};

export function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form || !window.fetch) return;

  const button = form.querySelector('button[type="submit"]');
  const label = form.querySelector("[data-submit-label]");
  const status = form.querySelector("[data-form-status]");
  const mailto = document.querySelector("[data-email]")?.getAttribute("href");
  const fields = Object.keys(rules).map((name) => form.elements.namedItem(name));
  const idleLabel = label.textContent;
  let sending = false;

  // The messages below replace the browser's own pop-ups.
  form.noValidate = true;

  const validate = (field) => {
    const message = field.validity.typeMismatch ? BAD_EMAIL : rules[field.name](field.value.trim());
    document.getElementById(`${field.id}-error`).textContent = message;
    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
    return !message;
  };

  const setStatus = (message, type) => {
    status.classList.toggle("is-error", type === "error");
    status.classList.toggle("is-success", type === "success");
    status.textContent = message;
  };

  const showSendError = () => {
    setStatus("Sorry, your message could not be sent. Please try again", "error");
    if (!mailto) {
      status.append(".");
      return;
    }
    const link = document.createElement("a");
    link.href = mailto;
    link.textContent = mailto.replace("mailto:", "");
    status.append(", or email me at ", link);
  };

  const setSending = (value) => {
    sending = value;
    button.disabled = value;
    label.textContent = value ? "Sending…" : idleLabel;
    form.classList.toggle("is-sending", value);
  };

  const send = async () => {
    const body = new URLSearchParams(new FormData(form)).toString();
    setSending(true);
    setStatus("Sending your message…");
    // A disabled button loses focus, so focus moves to the progress message.
    status.focus({ preventScroll: true });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("Thank you. Your message has been sent.", "success");
    } catch (error) {
      // What was typed stays in the form.
      showSendError();
    } finally {
      setSending(false);
    }
    // Brings the result into view, unless the visitor has moved elsewhere.
    if (document.activeElement === status) status.scrollIntoView({ block: "nearest" });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (sending) return;
    revealNow([form.closest("[data-reveal]") || form]);

    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      const count = invalid.length === 1 ? "1 field" : `${invalid.length} fields`;
      setStatus(`Please check ${count} above.`, "error");
      invalid[0].focus();
      return;
    }
    send();
  });

  // Once a field is marked, it is checked again as the visitor types.
  form.addEventListener("input", (event) => {
    if (sending) return;
    if (event.target.getAttribute("aria-invalid")) validate(event.target);
    if (status.textContent) setStatus("");
  });
}
