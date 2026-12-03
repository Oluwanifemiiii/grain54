// Serverless function: receives the contact form and saves it as a row in Airtable.
// Deploys as a Vercel Function at /api/enquiry; in local dev, vite.config.js
// routes the same path to this handler. Email notifications are handled by an
// Airtable Automation ("When record created" → "Send email") on the table.
//
// Required environment variables (server-side only, never prefixed VITE_):
//   AIRTABLE_TOKEN    – personal access token with data.records:write on the base
//                       (https://airtable.com/create/tokens)
//   AIRTABLE_BASE_ID  – starts with "app…", from the base's URL
//   AIRTABLE_TABLE    – table name or id, e.g. "Enquiries"
//
// The table needs these fields (names must match exactly):
//   Name, Organisation, Email, Phone, Role, Country, Message, Consent (checkbox)
// Add a "Created time" field too if you want a submission timestamp.

const MAX_LEN = { name: 200, organisation: 200, email: 320, phone: 50, role: 100, country: 100, message: 5000 };

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function clean(input) {
  const out = {};
  for (const [key, max] of Object.entries(MAX_LEN)) {
    out[key] = typeof input?.[key] === 'string' ? input[key].trim().slice(0, max) : '';
  }
  out.consent = input?.consent === true;
  return out;
}

export async function POST(request) {
  const { AIRTABLE_TOKEN, AIRTABLE_BASE_ID, AIRTABLE_TABLE } = process.env;
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE) {
    console.error('Enquiry endpoint is missing AIRTABLE_TOKEN, AIRTABLE_BASE_ID or AIRTABLE_TABLE');
    return json(500, { error: 'Enquiries are not configured.' });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'Invalid request.' });
  }

  // Honeypot: real visitors never see or fill this field.
  if (body?.website) return json(200, { ok: true });

  const v = clean(body);
  if (!v.name || !/^\S+@\S+\.\S+$/.test(v.email) || !v.consent) {
    return json(400, { error: 'Please complete the required fields.' });
  }

  const fields = {
    Name: v.name,
    Organisation: v.organisation,
    Email: v.email,
    Phone: v.phone,
    Role: v.role,
    Country: v.country,
    Message: v.message,
    Consent: v.consent,
  };
  // Leave blank optional fields out so single-select fields don't get an empty option.
  for (const k of Object.keys(fields)) if (fields[k] === '') delete fields[k];

  const res = await fetch(
    `https://api.airtable.com/v0/${encodeURIComponent(AIRTABLE_BASE_ID)}/${encodeURIComponent(AIRTABLE_TABLE)}`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}`, 'Content-Type': 'application/json' },
      // typecast lets Airtable add new options to a single-select "Role" field automatically.
      body: JSON.stringify({ records: [{ fields }], typecast: true }),
    },
  );

  if (!res.ok) {
    console.error('Airtable error', res.status, await res.text());
    return json(502, { error: 'Could not save your message.' });
  }
  return json(200, { ok: true });
}
