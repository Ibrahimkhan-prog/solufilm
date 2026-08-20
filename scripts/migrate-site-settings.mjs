// One-time migration: converts siteSettings' plain string/text fields
// into { fr: "", en: <existing value> } objects, so the schema can
// switch those fields to localeString/localeText types.
//
// Run in DRY RUN mode first (default) to see what would change.
// Add --write to actually apply changes.
//
// Usage:
//   node --env-file=.env.local scripts/migrate-site-settings.mjs
//   node --env-file=.env.local scripts/migrate-site-settings.mjs --write

import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!token) {
  console.error("Missing SANITY_WRITE_TOKEN in .env.local");
  process.exit(1);
}
if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

// Fields on siteSettings that should become { fr, en } objects.
const FIELDS_TO_MIGRATE = [
  "heroHeadline",
  "heroSubheadline",
  "whoWeAreHeading",
  "whoWeAreBody",
  "ctaHeading",
  "ctaBody",
  "residentialTitle",
  "residentialDescription",
  "commercialTitle",
  "commercialDescription",
  "decorativeTitle",
  "decorativeDescription",
  "customTitle",
  "customDescription",
  "footerBadge1Text",
  "footerBadge2Text",
  "metaTitle",
  "metaDescription",
];

const isWrite = process.argv.includes("--write");

async function run() {
  const docs = await client.fetch(`*[_type == "siteSettings"]`);

  if (docs.length === 0) {
    console.log("No siteSettings documents found. Nothing to do.");
    return;
  }

  for (const doc of docs) {
    const patch = {};
    let changedCount = 0;

    for (const field of FIELDS_TO_MIGRATE) {
      const currentValue = doc[field];

      // Skip if field doesn't exist, or is already migrated (already an object).
      if (currentValue === undefined || currentValue === null) continue;
      if (typeof currentValue === "object") {
        console.log(`  [skip] ${field} — already an object, looks migrated`);
        continue;
      }

      patch[field] = { fr: "", en: currentValue };
      changedCount++;
    }

    console.log(`\nDocument ${doc._id} (${changedCount} fields to migrate):`);
    for (const [field, value] of Object.entries(patch)) {
      console.log(`  ${field}: "${value.en}" -> { fr: "", en: "${value.en}" }`);
    }

    if (isWrite && changedCount > 0) {
      await client.patch(doc._id).set(patch).commit();
      console.log(`  -> WROTE changes to ${doc._id}`);
    }
  }

  if (!isWrite) {
    console.log("\nDry run complete. No changes written. Re-run with --write to apply.");
  } else {
    console.log("\nMigration complete.");
  }
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
