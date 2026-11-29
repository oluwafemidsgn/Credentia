// Fix the "Needs update" checklists that now have an official source (29 Nov 2026).
//
// Dry run by default: prints every change and writes nothing.
//   node scripts/fix-needs-update-2026-11.mjs           (preview)
//   node scripts/fix-needs-update-2026-11.mjs --apply   (write to Sanity)
//
// Needs .env.local with NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET
// and SANITY_API_WRITE_TOKEN, same as the other scripts in this folder.
//
// Document titles matched against the live content on 29 Nov 2026
// (public Sanity read): each fee sits on a "Payment receipt" document.
//
// Only fees and times confirmed on an official page on 29 Nov 2026 are changed.
// Anything still unconfirmed (NIN fee, marriage fee, Lands Bureau totals, JAMB
// UTME, Tax ID page) is left alone and listed at the end.

import { createClient } from "next-sanity";
import { readFileSync } from "node:fs";

const APPLY = process.argv.includes("--apply");
const TODAY = "2026-11-29";

const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const get = (k) => {
  const m = env.match(new RegExp("^" + k + "=(.*)$", "m"));
  return m ? m[1].trim().replace(/^["']|["']$/g, "") : "";
};

const client = createClient({
  projectId: get("SANITY_PROJECT_ID") || get("NEXT_PUBLIC_SANITY_PROJECT_ID"),
  dataset: get("SANITY_DATASET") || get("NEXT_PUBLIC_SANITY_DATASET") || "production",
  apiVersion: "2025-06-01",
  token: get("SANITY_API_WRITE_TOKEN"),
  useCdn: false,
});

const NIS_SLA =
  "https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf";
const FRSC_FAQ = "https://nigeriadriverslicence.frsc.gov.ng/faq";

const PASSPORT_COST =
  "₦100,000 (32 pages, 5 years) or ₦200,000 (64 pages, 10 years), plus bank charges";
const PASSPORT_META = {
  lastVerified: TODAY,
  trustScore: 88,
  officialSource: NIS_SLA,
  verificationNote:
    "Fees and processing times checked against the NIS Service Level Agreement 2026 (revised April 2026). Document list not re-checked line by line.",
};

const LICENCE_COST =
  "₦15,000 (3 years) or ₦21,000 (5 years) for a car licence. Motorcycle or tricycle (Class A): ₦7,000 or ₦11,000. Each extra class is charged separately. Payment-channel charges may apply.";
const LICENCE_META = {
  lastVerified: TODAY,
  trustScore: 88,
  officialSource: FRSC_FAQ,
  verificationNote:
    "Licence fee checked on the official FRSC driver's licence FAQ on 29 Nov 2026. Other documents not re-checked line by line.",
};

/* Each job: a checklist slug, which documents to change (title regex),
   the fields to set on those documents, and checklist-level fields. */
const JOBS = [
  {
    slug: "international-passport-new",
    docs: [
      { match: /^payment receipt/i, set: { cost: PASSPORT_COST } },
      { match: /^biometric/i, set: { time: "Same day appointment. Passport ready in about 42 days from capture" } },
    ],
    meta: PASSPORT_META,
  },
  {
    slug: "international-passport-renewal",
    docs: [
      { match: /^payment receipt/i, set: { cost: PASSPORT_COST } },
      { match: /^biometric/i, set: { time: "Same day. Passport ready in about 21 days from capture" } },
    ],
    meta: PASSPORT_META,
  },
  {
    slug: "passport-new-renewal",
    docs: [{ match: /^payment receipt/i, set: { cost: PASSPORT_COST + ". New passport ready in about 42 days from capture, renewal about 21 days" } }],
    meta: PASSPORT_META,
  },
  {
    slug: "child-international-passport",
    docs: [{ match: /^payment receipt/i, set: { cost: PASSPORT_COST } }],
    meta: { ...PASSPORT_META, trustScore: 85, verificationNote: PASSPORT_META.verificationNote + " Child-specific consent rules still to check on the NIS portal." },
  },
  {
    slug: "drivers-license-first-time",
    docs: [{ match: /^payment receipt/i, set: { cost: LICENCE_COST } }],
    meta: LICENCE_META,
  },
  {
    slug: "drivers-license-renewal",
    docs: [{ match: /^payment receipt/i, set: { cost: LICENCE_COST } }],
    meta: LICENCE_META,
  },
  {
    slug: "bvn-enrollment",
    insert: {
      _key: "doc-nrbvn-2026",
      _type: "checklistDocument",
      title: "Living abroad? Use the Non-Resident BVN (NRBVN) instead",
      description:
        "Nigerians abroad can get a BVN without visiting a bank. Apply on the NIBSS NRBVN portal with your Nigerian passport (valid or expired), proof of where you live abroad and a recent utility bill. Launched May 2025.",
      where: "NIBSS NRBVN portal (official NIBSS site)",
      cost: "US$50, not refundable",
      time: "Within 72 hours of approval",
      prereq: "Nigerian passport",
    },
    meta: {
      lastVerified: TODAY,
      trustScore: 87,
      verificationNote:
        "NRBVN route added from the CBN and NIBSS announcement (May 2025) as reported by TheCable and Nairametrics. Capture the NIBSS portal page to raise the score.",
    },
  },
];

const NOT_CHANGED = [
  "Correct your NIN details: NIMC fee page shows no amount. Press cites N28,574 (DOB) and N2,000 (other fields) from NIMC fee schedule v3.0. Need the PDF.",
  "Court / Registry Marriage: eCitiBiz overview lists no fee. Do not publish a fee.",
  "Governor's Consent, Deed of Assignment, C of O: rates are percentages of the Blue Book 2026 value (from 1 May 2026). Need a Lands Bureau page before changing copy.",
  "Tax Identification Number (TIN): replace with 'Your Tax ID (it's your NIN)' after the NRS page is captured (score 80 under the stricter standard).",
  "JAMB UTME, WAEC, PVC pages, bank tiers, CAC pages, birth registration: still below 85 or awaiting merge.",
];

let changes = 0;
for (const job of JOBS) {
  const doc = await client.fetch(
    `*[_type == "checklist" && slug.current == $slug][0]{ _id, title, documents[]{ _key, title, cost, time } }`,
    { slug: job.slug }
  );
  if (!doc) {
    console.log(`\n⚠ ${job.slug}: not found, skipped`);
    continue;
  }
  console.log(`\n■ ${doc.title} (${job.slug})`);
  let patch = client.patch(doc._id).set(job.meta);
  console.log(`  set ${Object.keys(job.meta).join(", ")}`);

  for (const rule of job.docs ?? []) {
    const targets = (doc.documents ?? []).filter(
      (d) => rule.match.test(d.title ?? "")
    );
    if (targets.length === 0) console.log(`  ⚠ no document matched ${rule.match}; fix by hand in Studio`);
    for (const t of targets) {
      for (const [field, value] of Object.entries(rule.set)) {
        console.log(`  "${t.title}" ${field}: "${t[field] ?? ""}" → "${value}"`);
        patch = patch.set({ [`documents[_key=="${t._key}"].${field}`]: value });
      }
    }
  }

  if (job.insert) {
    const exists = (doc.documents ?? []).some((d) => d._key === job.insert._key);
    if (exists) console.log(`  "${job.insert.title}" already there, skipped`);
    else {
      console.log(`  + add document "${job.insert.title}"`);
      patch = patch.setIfMissing({ documents: [] }).append("documents", [job.insert]);
    }
  }

  changes++;
  if (APPLY) {
    await patch.commit();
    console.log("  ✓ written");
  }
}

console.log(`\n${changes} checklists ${APPLY ? "updated" : "would be updated (dry run, add --apply to write)"}.`);
console.log("\nLeft unchanged on purpose:");
for (const n of NOT_CHANGED) console.log(`  - ${n}`);
