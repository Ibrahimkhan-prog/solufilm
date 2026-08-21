// Migrates servicesPage, aboutPage, contactPage string/text fields
// into { fr: "", en: <existing value> } objects.
//
// Usage:
//   node --env-file=.env.local scripts/migrate-batch2.mjs
//   node --env-file=.env.local scripts/migrate-batch2.mjs --write

import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!token || !projectId) {
  console.error("Missing SANITY_WRITE_TOKEN or NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion: "2024-01-01", token, useCdn: false });

const SCHEMAS = {
  servicesPage: [
    "introHeading", "introBody",
    "residentialWindowsTitle", "residentialWindowsBody",
    "patioDoorsTitle", "patioDoorsBody",
    "commercialStorefrontsTitle", "commercialStorefrontsBody",
    "heatReductionTitle", "heatReductionBody",
    "uvProtectionTitle", "uvProtectionBody",
    "privacyTitle", "privacyBody",
    "aestheticsTitle", "aestheticsBody",
    "metaTitle", "metaDescription",
  ],
  aboutPage: ["heading", "bodyText", "milestonesHeading", "teamHeading", "metaTitle", "metaDescription"],
  contactPage: ["heading", "introText", "metaTitle", "metaDescription"],
};

const isWrite = process.argv.includes("--write");

async function run() {
  for (const [type, fields] of Object.entries(SCHEMAS)) {
    const docs = await client.fetch(`*[_type == "${type}"]`);
    if (docs.length === 0) {
      console.log(`\n[${type}] No documents found. Skipping.`);
      continue;
    }
    for (const doc of docs) {
      const patch = {};
      let changedCount = 0;
      for (const field of fields) {
        const currentValue = doc[field];
        if (currentValue === undefined || currentValue === null) continue;
        if (typeof currentValue === "object") {
          console.log(`  [${type}] [skip] ${field} — already migrated`);
          continue;
        }
        patch[field] = { fr: "", en: currentValue };
        changedCount++;
      }
      console.log(`\n[${type}] Document ${doc._id} (${changedCount} fields to migrate):`);
      for (const [field, value] of Object.entries(patch)) {
        console.log(`  ${field}: "${value.en}" -> { fr: "", en: "${value.en}" }`);
      }
      if (isWrite && changedCount > 0) {
        await client.patch(doc._id).set(patch).commit();
        console.log(`  -> WROTE changes to ${doc._id}`);
      }
    }
  }
  console.log(isWrite ? "\nMigration complete." : "\nDry run complete. Re-run with --write to apply.");
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
