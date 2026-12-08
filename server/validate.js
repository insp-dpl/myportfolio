// Contact form rules, shared by the browser and the server.
// The React form imports this same file, so both sides check the exact same rules.
// The server always re-checks, because anyone can send a request without using the form.

export const REASONS = ["Full-time role", "Internship", "Project collaboration", "Other"];
export const CONTACT_TIMES = ["Morning", "Afternoon", "Evening"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(data) {
  const errors = {};
  const s = (v) => (typeof v === "string" ? v.trim() : "");

  if (s(data.fullName).length < 2) errors.fullName = "Enter your full name.";
  else if (s(data.fullName).length > 100) errors.fullName = "Keep your name under 100 characters.";

  if (s(data.email) === "") errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(s(data.email)) || s(data.email).length > 254) {
    errors.email = "Enter an email address in the format name@company.com.";
  }

  if (s(data.organization).length > 120) errors.organization = "Keep the organization under 120 characters.";

  if (!REASONS.includes(data.reason)) errors.reason = "Choose a reason for contacting.";
  if (!CONTACT_TIMES.includes(data.contactTime)) errors.contactTime = "Choose the best time to reach you.";

  const len = s(data.message).length;
  if (len === 0) errors.message = "Enter a message.";
  else if (len < 20) errors.message = `Your message needs at least 20 characters (currently ${len}).`;
  else if (len > 500) errors.message = "Keep your message to 500 characters or fewer.";

  if (data.consent !== true) errors.consent = "Check the box to agree to be contacted.";

  return errors;
}