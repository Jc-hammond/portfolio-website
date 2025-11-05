import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io (not required for local development)
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io (not required for local development)
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: "app",
        label: "Apps",
        path: "content",
        format: "json",
        match: {
          include: "apps",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => {
              return "apps";
            },
          },
        },
        fields: [
          {
            type: "object",
            name: "apps",
            label: "Apps",
            list: true,
            ui: {
              itemProps: (item) => {
                return { label: item?.name || "New App" };
              },
            },
            fields: [
              {
                type: "string",
                name: "id",
                label: "ID",
                required: true,
                description: "Unique identifier (lowercase, no spaces)",
              },
              {
                type: "string",
                name: "name",
                label: "Name",
                required: true,
              },
              {
                type: "string",
                name: "tagline",
                label: "Tagline",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "string",
                name: "summary",
                label: "Summary",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "string",
                name: "categories",
                label: "Categories",
                list: true,
                options: ["Health", "Fitness", "Fintech", "Productivity", "Social"],
              },
              {
                type: "string",
                name: "platform",
                label: "Platform",
                required: true,
                options: ["iOS", "Android", "iOS & Android"],
              },
              {
                type: "string",
                name: "focus",
                label: "Tech Focus",
                required: true,
                description: "Main technology or architecture (e.g., SwiftUI, React Native, Offline-first)",
              },
              {
                type: "object",
                name: "imageColors",
                label: "Image Colors (Placeholder)",
                fields: [
                  {
                    type: "string",
                    name: "start",
                    label: "Start Color",
                    description: "Hex color (e.g., #241313)",
                  },
                  {
                    type: "string",
                    name: "end",
                    label: "End Color",
                    description: "Hex color (e.g., #ff6b6b)",
                  },
                ],
              },
              {
                type: "image",
                name: "logo",
                label: "App Logo",
                description: "App icon/logo (1024×1024px recommended). Will be displayed at 80px on the website.",
              },
              {
                type: "image",
                name: "screenshot",
                label: "App Screenshot",
                description: "Main screenshot image (2000×1500px landscape). Will be shown on desktop, hidden on mobile.",
              },
              {
                type: "string",
                name: "tech",
                label: "Tech Stack",
                list: true,
                description: "Technologies used in this project",
              },
              {
                type: "string",
                name: "highlights",
                label: "Highlights",
                list: true,
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "string",
                name: "problem",
                label: "Problem",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "string",
                name: "approach",
                label: "Approach",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
              {
                type: "string",
                name: "result",
                label: "Result",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
            ],
          },
        ],
      },
      {
        name: "job",
        label: "Career Timeline",
        path: "content",
        format: "json",
        match: {
          include: "jobs",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => {
              return "jobs";
            },
          },
        },
        fields: [
          {
            type: "object",
            name: "jobs",
            label: "Jobs",
            list: true,
            ui: {
              itemProps: (item) => {
                return { label: `${item?.org || "New Job"} (${item?.year || ""})` };
              },
            },
            fields: [
              {
                type: "string",
                name: "year",
                label: "Year / Date Range",
                required: true,
                description: "e.g., 2024 or 2021–2023",
              },
              {
                type: "string",
                name: "title",
                label: "Job Title",
                required: true,
              },
              {
                type: "string",
                name: "org",
                label: "Organization",
                required: true,
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                required: true,
                ui: {
                  component: "textarea",
                },
              },
            ],
          },
        ],
      },
      {
        name: "settings",
        label: "Site Settings",
        path: "content",
        format: "json",
        match: {
          include: "settings",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => {
              return "settings";
            },
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "image",
            name: "resumePath",
            label: "Resume PDF",
            description: "Upload your resume PDF file. It will be available for download on the site.",
            required: true,
          },
          {
            type: "string",
            name: "email",
            label: "Contact Email",
            description: "Primary email address used throughout the site",
            required: true,
          },
          {
            type: "string",
            name: "availability",
            label: "Availability Status",
            description: "Your current availability message",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            name: "brand",
            label: "Brand Information",
            description: "Your name and initials used across the site",
            fields: [
              {
                type: "string",
                name: "name",
                label: "Full Name",
                description: "Your full name (e.g., Connor Hammond)",
                required: true,
              },
              {
                type: "string",
                name: "initials",
                label: "Initials",
                description: "Your initials for avatar (e.g., CH)",
                required: true,
              },
              {
                type: "image",
                name: "profileImage",
                label: "Profile Picture",
                description: "Your profile photo (leave empty to show initials)",
              },
            ],
          },
          {
            type: "object",
            name: "social",
            label: "Social & External Links",
            description: "URLs for your social profiles and booking links",
            fields: [
              {
                type: "string",
                name: "linkedinUrl",
                label: "LinkedIn Profile URL",
                required: true,
              },
              {
                type: "string",
                name: "communityUrl",
                label: "Community URL",
                description: "App Launch Club or other community link",
                required: true,
              },
              {
                type: "string",
                name: "calUrl",
                label: "Calendar Booking URL",
                description: "Cal.com or Calendly link",
                required: true,
              },
            ],
          },
          {
            type: "string",
            name: "companyNames",
            label: "Company Names",
            description: "Companies you've worked with (used in Hero trust logos and About section)",
            list: true,
          },
          {
            type: "object",
            name: "cta",
            label: "Call-to-Action Button Labels",
            description: "Reusable button text used throughout the site",
            fields: [
              {
                type: "string",
                name: "primary",
                label: "Primary CTA",
                description: 'e.g., "View Case Studies"',
              },
              {
                type: "string",
                name: "secondary",
                label: "Secondary CTA",
                description: 'e.g., "Book A Call"',
              },
              {
                type: "string",
                name: "contact",
                label: "Contact CTA",
                description: 'e.g., "Let\'s Build Together"',
              },
              {
                type: "string",
                name: "email",
                label: "Email CTA",
                description: 'e.g., "Email Me"',
              },
              {
                type: "string",
                name: "downloadResume",
                label: "Download Resume CTA",
                description: 'e.g., "Download Résumé"',
              },
              {
                type: "string",
                name: "getInTouch",
                label: "Get In Touch CTA",
                description: 'e.g., "Get In Touch" (mobile)',
              },
            ],
          },
        ],
      },
      {
        name: "pageContent",
        label: "Page Content",
        path: "content",
        format: "json",
        match: {
          include: "page-content",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => "page-content",
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero Section",
            description: "Main homepage hero content",
            fields: [
              {
                type: "string",
                name: "badge",
                label: "Badge Text",
                description: 'e.g., "Currently shipping SwiftUI at CxAlloy"',
              },
              {
                type: "string",
                name: "heading",
                label: "Main Heading",
                description: "Primary hero heading",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "subheading",
                label: "Subheading",
                description: "Supporting text under main heading",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "trustLabel",
                label: "Trust Section Label",
                description: 'e.g., "Trusted By"',
              },
              {
                type: "string",
                name: "trustLogos",
                label: "Trust Company Names",
                description: "Company logos/names to display",
                list: true,
              },
              {
                type: "object",
                name: "floatingCard",
                label: "Floating Card",
                description: '"In Flight" project card',
                fields: [
                  { type: "string", name: "badge", label: "Badge" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "techLogos",
                label: "Tech Logos",
                description: "Floating tech logo cards displayed in the hero section background",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.name || "New Tech Logo" }),
                },
                fields: [
                  { type: "string", name: "name", label: "Technology Name", required: true, description: "e.g., Swift, React Native, Claude" },
                  { type: "image", name: "logo", label: "Logo Image", required: true, description: "Upload a PNG/SVG logo (recommended: 200×200px or larger, transparent background)" },
                  { type: "string", name: "size", label: "Size", options: ["xs", "small", "medium", "large", "xl"], description: "Display size of the logo card" },
                  { type: "string", name: "layer", label: "Visual Layer", required: true, options: ["background", "midground", "foreground"], description: "Background = subtle (35% opacity), Midground = moderate (55%), Foreground = prominent (75%)" },
                  { type: "string", name: "position", label: "Position", required: true, options: ["orbit-top-left", "orbit-top", "orbit-top-right", "orbit-left", "orbit-right", "orbit-bottom-left", "orbit-bottom", "orbit-bottom-right", "orbit-upper-left", "orbit-upper-right", "orbit-lower-left", "orbit-lower-right"], description: "Orbital position around the center 'IN FLIGHT' card" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "About Section",
            description: "About page content",
            fields: [
              { type: "string", name: "sectionLabel", label: "Section Label" },
              { type: "string", name: "sectionHeading", label: "Section Heading", ui: { component: "textarea" } },
              {
                type: "object",
                name: "profile",
                label: "Profile Info",
                fields: [
                  { type: "string", name: "title", label: "Job Title" },
                  { type: "string", name: "location", label: "Location" },
                ],
              },
              {
                type: "object",
                name: "bio",
                label: "Biography",
                fields: [
                  { type: "string", name: "paragraph1", label: "First Paragraph", ui: { component: "textarea" } },
                  { type: "string", name: "paragraph2", label: "Second Paragraph", ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "operatingPrinciples",
                label: "Operating Principles",
                fields: [
                  { type: "string", name: "label", label: "Section Label" },
                  { type: "string", name: "items", label: "Principles", list: true, ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "education",
                label: "Education",
                fields: [
                  { type: "string", name: "label", label: "Section Label" },
                  {
                    type: "object",
                    name: "items",
                    label: "Education Items",
                    list: true,
                    ui: {
                      itemProps: (item) => ({ label: `${item?.school || "New Item"}` }),
                    },
                    fields: [
                      { type: "string", name: "school", label: "School/Institution", required: true },
                      { type: "string", name: "degree", label: "Degree/Certificate", required: true },
                      { type: "string", name: "year", label: "Year", required: true },
                    ],
                  },
                ],
              },
              {
                type: "object",
                name: "cards",
                label: "Info Cards",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.title || "New Card" }),
                },
                fields: [
                  { type: "string", name: "title", label: "Card Title", required: true },
                  { type: "string", name: "description", label: "Card Description", required: true, ui: { component: "textarea" } },
                  { type: "string", name: "tags", label: "Tags", list: true },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "contact",
            label: "Contact Section",
            fields: [
              { type: "string", name: "sectionLabel", label: "Section Label" },
              { type: "string", name: "sectionHeading", label: "Section Heading", ui: { component: "textarea" } },
              { type: "string", name: "sectionSubheading", label: "Section Subheading", ui: { component: "textarea" } },
              {
                type: "object",
                name: "availabilityStatus",
                label: "Availability Status",
                fields: [
                  { type: "string", name: "status", label: "Status Heading" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "responseTime", label: "Response Time" },
                ],
              },
              {
                type: "object",
                name: "contactLinks",
                label: "Contact Links",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.name || "New Link" }),
                },
                fields: [
                  { type: "string", name: "name", label: "Link Name", required: true },
                  { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                  { type: "string", name: "label", label: "Button Label" },
                ],
              },
              {
                type: "object",
                name: "bottomCard",
                label: "Bottom Card",
                fields: [
                  { type: "string", name: "heading", label: "Heading" },
                  { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "navigation",
            label: "Navigation",
            fields: [
              {
                type: "object",
                name: "navItems",
                label: "Navigation Items",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.name || "New Item" }),
                },
                fields: [
                  { type: "string", name: "name", label: "Link Name", required: true },
                  { type: "string", name: "href", label: "Link URL/Anchor", required: true },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Footer",
            fields: [
              { type: "string", name: "copyrightText", label: "Copyright Text", description: "Text after © {year} Connor Hammond —" },
              {
                type: "object",
                name: "links",
                label: "Footer Links",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.name || "New Link" }),
                },
                fields: [
                  { type: "string", name: "name", label: "Link Name", required: true },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "sections",
            label: "Section Headings",
            description: "Headings for various sections",
            fields: [
              {
                type: "object",
                name: "featuredApps",
                label: "Featured Apps Section",
                fields: [
                  { type: "string", name: "label", label: "Section Label" },
                  { type: "string", name: "heading", label: "Section Heading", ui: { component: "textarea" } },
                  { type: "string", name: "subheading", label: "Section Subheading", ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "careerTimeline",
                label: "Career Timeline Section",
                fields: [
                  { type: "string", name: "label", label: "Section Label" },
                  { type: "string", name: "heading", label: "Section Heading", ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "statsBand",
                label: "Stats Band Section",
                fields: [
                  { type: "string", name: "label", label: "Section Label" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "stats",
        label: "Stats & Metrics",
        path: "content",
        format: "json",
        match: {
          include: "stats",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => "stats",
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero Stats",
            description: "3 stats displayed in Hero section",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.label || "New Stat" }),
            },
            fields: [
              { type: "string", name: "label", label: "Label", required: true },
              { type: "string", name: "value", label: "Value", description: "Leave blank to auto-calculate from apps count" },
              { type: "string", name: "note", label: "Note", description: "Internal note (not displayed)" },
            ],
          },
          {
            type: "object",
            name: "statsBand",
            label: "Stats Band",
            description: "4 stats displayed in Stats Band section",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.label || "New Stat" }),
            },
            fields: [
              { type: "string", name: "label", label: "Label", required: true },
              { type: "string", name: "value", label: "Value", description: "Leave blank to auto-calculate from apps count" },
              { type: "string", name: "note", label: "Note", description: "Internal note (not displayed)" },
            ],
          },
        ],
      },
      {
        name: "process",
        label: "Process & Methodology",
        path: "content",
        format: "json",
        match: {
          include: "process",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => "process",
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          { type: "string", name: "sectionLabel", label: "Section Label" },
          { type: "string", name: "sectionHeading", label: "Section Heading", ui: { component: "textarea" } },
          {
            type: "object",
            name: "steps",
            label: "Process Steps",
            list: true,
            ui: {
              itemProps: (item) => ({ label: `${item?.number || ""}. ${item?.title || "New Step"}` }),
            },
            fields: [
              { type: "string", name: "number", label: "Step Number", description: 'e.g., "01"', required: true },
              { type: "string", name: "title", label: "Step Title", required: true },
              { type: "string", name: "description", label: "Description", required: true, ui: { component: "textarea" } },
              { type: "string", name: "tools", label: "Tools", list: true },
              { type: "string", name: "deliverable", label: "Deliverable", required: true },
              { type: "boolean", name: "highlight", label: "Highlight Step", description: "Mark as featured step" },
            ],
          },
          {
            type: "object",
            name: "aiWorkflow",
            label: "AI Workflow Callout",
            description: "Signature AI workflow section",
            fields: [
              { type: "string", name: "badge", label: "Badge Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
              { type: "string", name: "tags", label: "Tags/Benefits", list: true },
              { type: "string", name: "promptLabel", label: "Prompt Section Label" },
              { type: "string", name: "promptExample", label: "Prompt Example", ui: { component: "textarea" } },
              { type: "string", name: "guardrailsLabel", label: "Guardrails Section Label" },
              { type: "string", name: "guardrailsText", label: "Guardrails Text", ui: { component: "textarea" } },
            ],
          },
        ],
      },
      {
        name: "techStack",
        label: "Tech Stack",
        path: "content",
        format: "json",
        match: {
          include: "tech-stack",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => "tech-stack",
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          { type: "string", name: "sectionLabel", label: "Section Label" },
          { type: "string", name: "sectionHeading", label: "Section Heading", ui: { component: "textarea" } },
          { type: "string", name: "sectionSubheading", label: "Section Subheading", ui: { component: "textarea" } },
          {
            type: "object",
            name: "categories",
            label: "Tech Categories",
            list: true,
            ui: {
              itemProps: (item) => ({ label: `${item?.icon || ""} ${item?.title || "New Category"}` }),
            },
            fields: [
              { type: "string", name: "icon", label: "Icon Emoji", description: 'e.g., "📱"' },
              { type: "string", name: "title", label: "Category Title", required: true },
              { type: "string", name: "description", label: "Description", required: true, ui: { component: "textarea" } },
              { type: "string", name: "technologies", label: "Technologies", list: true, required: true },
              { type: "string", name: "badge", label: "Badge", description: 'Optional badge (e.g., "AI")' },
            ],
          },
        ],
      },
      {
        name: "testimonials",
        label: "Testimonials & Contributions",
        path: "content",
        format: "json",
        match: {
          include: "testimonials",
        },
        ui: {
          filename: {
            readonly: true,
            slugify: () => "testimonials",
          },
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          { type: "string", name: "sectionLabel", label: "Section Label" },
          { type: "string", name: "sectionHeading", label: "Section Heading", ui: { component: "textarea" } },
          {
            type: "object",
            name: "testimonials",
            label: "Testimonials",
            list: true,
            ui: {
              itemProps: (item) => ({ label: `${item?.company || "New Testimonial"}` }),
            },
            fields: [
              { type: "string", name: "name", label: "Name/Attribution", required: true },
              { type: "string", name: "title", label: "Project Title", required: true },
              { type: "string", name: "company", label: "Company", required: true },
              { type: "string", name: "avatar", label: "Avatar Text", description: "2-3 character initials for avatar", required: true },
              { type: "string", name: "quote", label: "Quote/Contribution", required: true, ui: { component: "textarea" } },
            ],
          },
        ],
      },
    ],
  },
});
