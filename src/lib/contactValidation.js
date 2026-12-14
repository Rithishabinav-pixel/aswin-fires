// Shared between the contact form (client) and its API route (server) so both sides agree.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s-]{7,16}$/;
const NAME_RE = /^[A-Za-z][A-Za-z\s.'-]{1,79}$/;

/** Validates trimmed contact-form fields. Returns { ok, errors, data } where data is the trimmed input. */
export function validateContactSubmission({ name, email, phone, location, message }) {
  const data = {
    name: (name ?? "").trim(),
    email: (email ?? "").trim(),
    phone: (phone ?? "").trim(),
    location: (location ?? "").trim(),
    message: (message ?? "").trim(),
  };
  const errors = {};

  if (!data.name) errors.name = "Name is required.";
  else if (!NAME_RE.test(data.name)) errors.name = "Enter a valid name.";

  if (!data.email) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address.";

  if (!data.phone) errors.phone = "Phone number is required.";
  else if (!PHONE_RE.test(data.phone)) errors.phone = "Enter a valid phone number.";

  if (!data.message) errors.message = "Message is required.";
  else if (data.message.length < 10) errors.message = "Message should be at least 10 characters.";

  return { ok: Object.keys(errors).length === 0, errors, data };
}
