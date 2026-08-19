"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

function singleton(S: any, type: string, title: string) {
  return S.listItem()
    .title(title)
    .child(S.document().schemaType(type).documentId(type));
}

const structure = (S: any) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              singleton(S, "siteSettings", "Home Page"),
              singleton(S, "servicesPage", "Services Page"),
              singleton(S, "aboutPage", "About Page"),
              singleton(S, "contactPage", "Contact Page"),
              singleton(S, "galleryPage", "Gallery Page"),
              singleton(S, "blogPage", "Blog Page"),
              singleton(S, "quotePage", "Quote Page"),
            ])
        ),
      singleton(S, "siteWideSettings", "Site-wide Settings"),
      S.divider(),
      S.listItem()
        .title("Before / After Pair")
        .child(S.documentTypeList("beforeAfterPair").title("Before / After Pair")),
      S.listItem()
        .title("Blog Post")
        .child(S.documentTypeList("blogPost").title("Blog Post")),
      S.listItem()
        .title("FAQ Item")
        .child(S.documentTypeList("faqItem").title("FAQ Item")),
    ]);

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
