/**
 * Vercel serverless function: POST /api/contact
 * Saves a "Contact us" request from the CreatorPulse home page to a Google Form.
 * Google timestamps each response and can copy it into a linked Google Sheet.
 *
 * The form has four questions: Name, Mobile number, email id (all required) and Message.
 * A call-back request and the best time to call are written at the start of the Message.
 */

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_CHARS = /^\+?[0-9 ()\-]{7,24}$/;
const TIMES = ["Any time", "Morning (9am–12pm)", "Afternoon (12–5pm)", "Evening (5–8pm)"];

function clean(v, max) { return String(v == null ? "" : v).trim().slice(0, max); }

function validate(body) {
  const errors = {};
  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const phone = clean(body.phone, 24);
  const callback = body.callback === true || body.callback === "true" || body.callback === "on";
  const time = TIMES.includes(body.time) ? body.time : "Any time";
  const message = clean(body.msg, 1000);
  if (!name) errors.name = "Please add your name.";
  if (!EMAIL.test(email)) errors.email = "Please add a valid email address.";
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Please add your phone number.";
  else if (!PHONE_CHARS.test(phone) || digits.length < 7 || digits.length > 15) errors.phone = "Please check the phone number.";
  return { errors, value: { name, email, phone, callback, time, message } };
}

/* The Google Form "Creator Pulse form": its submit address and the ID of each question. */
const FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSdERwtwuZohGfy4VSYp6StBlf0HTibFFLPqynt5oH5fUjdsWw/formResponse",
  name: "entry.1558261828",    // Name (required)
  phone: "entry.749569438",    // Mobile number (required)
  email: "entry.2058641975",   // email id (required)
  message: "entry.1116934808"  // Message
};

function readBody(req) {
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  return body && typeof body === "object" ? body : {};
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }
  const body = readBody(req);
  if (body.company) return res.status(200).json({ ok: true }); // hidden field only bots fill in

  const { errors, value } = validate(body);
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  const c = FORM;
  const head = value.callback ? "Call back requested, " + value.time + "." : "No call back requested.";
  const form = new URLSearchParams();
  form.set(c.name, value.name);
  form.set(c.email, value.email);
  form.set(c.phone, value.phone);
  form.set(c.message, value.message ? head + "\n\n" + value.message : head);
  try {
    const g = await fetch(c.action, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form.toString(), redirect: "manual" });
    if (g.status >= 400) {
      console.error("Google Form rejected the submission:", g.status);
      return res.status(502).json({ ok: false, error: "Couldn't send your request just now. Please try again." });
    }
  } catch (e) {
    console.error("Could not reach Google Forms:", e);
    return res.status(502).json({ ok: false, error: "Couldn't send your request just now. Please try again." });
  }
  return res.status(200).json({ ok: true });
};

module.exports.validate = validate;
module.exports.FORM = FORM;
