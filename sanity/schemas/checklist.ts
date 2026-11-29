import { defineType, defineField, defineArrayMember } from "sanity";

export const checklistSchema = defineType({
  name: "checklist",
  title: "Checklist",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "e.g. University Admission",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "URL path e.g. university-admission → /checklist/university-admission",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Lagos",
    }),
    defineField({
      name: "updatedDate",
      title: "Last Updated",
      type: "string",
      description: "Displayed as-is e.g. May 2026",
    }),
    defineField({
      name: "lastVerified",
      title: "Last verified",
      type: "date",
      description:
        "The date someone last checked this checklist against its official source. Shown on the page. Leave empty if it has not been checked.",
    }),
    defineField({
      name: "trustScore",
      title: "Trust score (0 to 100)",
      type: "number",
      description:
        "From the Credentia trust rubric. 85 or more can publish. Shown on the page next to the last verified date.",
      validation: (r) => r.min(0).max(100).integer(),
    }),
    defineField({
      name: "officialSource",
      title: "Official source",
      type: "url",
      description: "The government page, gazette or circular this checklist was checked against.",
    }),
    defineField({
      name: "verificationNote",
      title: "Verification note (internal)",
      type: "text",
      rows: 2,
      description: "What was checked and what is still unconfirmed. Not shown on the site.",
    }),
    defineField({
      name: "sortedCount",
      title: "Documents Sorted / Verified",
      type: "number",
      description: "How many documents have been fully verified",
      initialValue: 0,
    }),
    defineField({
      name: "documents",
      title: "Documents",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "checklistDocument",
          title: "Document",
          fields: [
            defineField({
              name: "title",
              title: "Document Name",
              type: "string",
              description: "e.g. WAEC / NECO result",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
              description: "What the document is and why it is needed",
            }),
            defineField({
              name: "where",
              title: "Where to Get It",
              type: "string",
              description: "e.g. waecdirect.org or Local Government Secretariat",
            }),
            defineField({
              name: "cost",
              title: "Cost",
              type: "string",
              description: "e.g. Free or ₦2,500 – ₦5,000",
            }),
            defineField({
              name: "time",
              title: "Time to Obtain",
              type: "string",
              description: "e.g. Instant (online) or 1–4 weeks",
            }),
            defineField({
              name: "prereq",
              title: "You'll Need First",
              type: "string",
              description: "Prerequisite e.g. Exam already sat or None",
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "cost" },
          },
        }),
      ],
      validation: (r) => r.min(1),
    }),
    defineField({
      name: "relatedChecklists",
      title: "Related Checklists",
      description: "Shown as \"People also checked\" pills at the bottom of the page",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "checklist" }] })],
    }),
    defineField({
      name: "relatedGuide",
      title: "Related Guide (Blog Post)",
      type: "reference",
      to: [{ type: "blogPost" }],
      description:
        "Optional. If set, this blog post leads the \"From the blog\" section on the checklist page — wiring the checklist to its explainer guide.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category.label",
      count: "documents",
    },
    prepare({ title, subtitle, count }) {
      return {
        title,
        subtitle: `${subtitle || "No category"} · ${Array.isArray(count) ? count.length : 0} documents`,
      };
    },
  },
});
