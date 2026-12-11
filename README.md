<div align="center">

# Resume Builder

### Free and open source, fully customizable professional single-page resume builder

[![NextJS](https://skillicons.dev/icons?i=nextjs)](https://nextjs.org/)
[![Material React](https://skillicons.dev/icons?i=materialui)](https://mui.com/)
[![TailwindCSS](https://skillicons.dev/icons?i=tailwind)](https://tailwindcss.com/)
<a href="https://github.com/pmndrs/zustand"><img src="http://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/bear-face.png" alt="Zustand" height="48" width="48" /></a>

</div>

## About

Resume Builder is an open-source application for creating, customizing, and exporting single-page professional resumes directly in the browser.

Visit the [User Guide](USER_GUIDE.md) to get started or [Running the Environment](RUN_ENVIRONMENT.MD) for local and Docker setup.

Features:

- Customize with multiple templates (`Modern`, `Classic`, `Spotlight`, `Professional`, `Executive`) and colour schemes
- Fine-grained layout controls for page margins, padding, spacing, typography, and column split
- Drag-and-drop section reordering across template regions and custom section headings
- Click-to-edit preview sections with rich-text formatting
- No sign-up required — data persists locally in your browser with optional JSON import/export and cloud sharing

---

## Folder Structure

```text
resume-builder/
├── public/
│   ├── icons/                  # UI icons and app favicon
│   └── templates/              # WebP thumbnails for the template selector
├── scripts/
│   └── browser/                # Playwright verification & visual parity scripts
└── src/
    ├── app/                    # Next.js App Router pages and API routes
    │   ├── api/resumes/        # Cloud save/update (POST) and fetch (GET) endpoints
    │   ├── builder/            # Main builder route (/builder) and saved route (/builder/[id])
    │   ├── layout.tsx          # Root HTML shell, Google Fonts, and Emotion/MUI cache
    │   └── page.tsx            # Home landing page (/)
    ├── helpers/
    │   ├── common/             # Shared UI atoms, ErrorBoundary, Jodit rich-text editor & sanitizer
    │   ├── constants/          # Default resume JSON fixture, theme palettes, editor section map
    │   ├── resume-style/       # CSS custom-property helpers & validation for layout/typography
    │   ├── section-layout/     # @dnd-kit region/section reordering, normalization & title defaults
    │   ├── firestore.ts        # Optional Google Cloud Firestore client initialization
    │   ├── loadSavedResume.ts  # Server-side resume loader with view-count tracking
    │   ├── resumeEditAccess.ts # Edit-code hashing, timing-safe check & rate-limited transactions
    │   └── resumeMetadata.ts   # Versioned presentation metadata (__metadata) validator
    ├── modules/
    │   ├── home/               # Landing page components
    │   └── builder/
    │       ├── editor/         # Right-hand editor sidebar & per-section form modules
    │       ├── nav-bar/        # Top toolbar (Templates, Colours, Layout, Titles, Export, Import, PDF)
    │       └── resume/         # Live zoomed A4 preview shell (ResumeLayout, PagedResume)
    ├── stores/                 # Zustand stores + unified localStorage draft persistence
    ├── styles/                 # Global Tailwind v4 setup, @page A4 & @media print rules
    └── templates/
        ├── components/         # Shared reusable section families (profile, experience, education, skills, etc.)
        └── designs/            # Template compositions (modern, classic, spotlight, professional, executive)
            └── registry/       # Single source of truth for template metadata, section rules & layout defaults
```

---

## Way of Working

### 1. Resume Structuring & State

- **Schema & Stores**: Resume content follows a JSON Resume-inspired structure (`basics`, `work`, `education`, `volunteer`, `awards`, `activities`, and 7 categorized `skills` stores) aggregated by [`useResumeStore`](src/stores/useResumeStore.tsx).
- **Local-First Persistence**: All content and presentation stores hydrate once on mount via [`BuilderStateHydration`](src/modules/builder/BuilderStateHydration.tsx) and persist into a single `localStorage` key (`resume-draft`) managed by [`resumeDraftStorage`](src/stores/resumeDraftStorage.ts).
- **Templates & Regions**: Each template in [`TEMPLATE_REGISTRY`](src/templates/designs/registry/templates.ts) declares its regions (`left`, `right`, `main`, `sidebar`), default section order, and content-presence predicates. [`PagedResume`](src/modules/builder/resume/PagedResume.tsx) wraps the active template inside a fixed `210mm × 297mm` A4 page driven by CSS custom properties (`--resume-body`, `--resume-heading`, `--resume-name`, `--resume-padding`, etc.).

### 2. Editing & Customization

- **Interactive Preview**: Every section is wrapped in [`EditableResumeSection`](src/helpers/common/components/EditableResumeSection.tsx); clicking a section in the preview opens the corresponding editor module and tab via [`useEditorStore`](src/stores/useEditorStore.ts).
- **Rich Text & Sanitization**: Descriptions and summaries use [`RichtextEditor`](src/helpers/common/components/richtext/index.tsx) (Jodit) with strict HTML sanitization ([`sanitizeRichText`](src/helpers/common/components/richtext/sanitize.ts)) before rendering through [`HTMLRenderer`](src/helpers/common/components/HTMLRenderer.tsx).
- **Layout, Colours & Titles**:
  - **Colours**: Choose a system palette or customize background, text, heading, and highlight colours.
  - **Layout**: Adjust density presets, page margins, padding, spacing, typography, and column split with live preview and undo/redo history ([`useResumeStyleStore`](src/stores/useResumeStyleStore.ts)).
  - **Titles & Reorder**: Rename section headings per template (`Titles`) or toggle **Enable section reorder** to drag sections within and across regions using `@dnd-kit`.
- **Reset Defaults**: Restores default resume content, section order, styles, titles, and colours while keeping the user on the currently selected template.

### 3. Exporting, Importing & Downloading

- **Download as PDF**: [`PrintResume`](src/modules/builder/nav-bar/components/PrintResume.tsx) exits reorder mode if active and triggers `window.print()`, relying on `@page { size: A4; margin: 0; }` and `@media print` styles in [`globals.css`](src/styles/globals.css) to output a crisp, selectable-text A4 PDF without browser scaling or UI chrome.
- **JSON Export / Import**: Exporting downloads a JSON bundle containing both resume content and `__metadata` (template, titles, layout, colours, and styles). Importing via file upload or `?importUrl=` validates every field through [`normalizeImportedResume`](src/modules/builder/nav-bar/normalizeImportedResume.ts) before updating stores.
- **Optional Cloud Sync**: Saving to the cloud posts to `POST /api/resumes`, stores the document in Firestore with a 4-character hashed edit code, and returns separate **View-only** and **Edit** links (`/builder/<id>`).

---

## Running Locally

### Prerequisites

- Node.js (`>=22.13` recommended; see `.node-version`) and npm
- Optional: Docker & Docker Compose (for containerized runs)

### 1. Local Development Server

1. Navigate to the application directory:
   ```sh
   cd resume-builder
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) (or go straight to [http://localhost:3000/builder](http://localhost:3000/builder)).

### 2. Local Production Build

```sh
npm run build
npm run start
```

### 3. Run via Docker

```sh
docker compose up -d --build
```

Visit [http://localhost:3000](http://localhost:3000) in your browser, and stop the container with `docker compose down`.

### 4. Optional Cloud Storage (Firestore)

Local editing, JSON import/export, and PDF downloads work without any backend setup. To enable **Save to cloud** / **Update in Cloud**, create a `.env.local` file in `resume-builder/` (keep service account keys outside the repo):

```dotenv
GOOGLE_CLOUD_PROJECT=your-project-id
GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json
# Optional; defaults to (default)
FIRESTORE_DATABASE_ID=(default)
```

Restart `npm run dev` after updating `.env.local`. See [Running the Environment](RUN_ENVIRONMENT.MD) for Docker credential mounting details.

### 5. Quality Checks

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
```

## Contributing Guide

If you are interested in contributing (fixing bugs, improving features, or creating a resume template), please refer to the [Contributing Guide](./CONTRIBUTING.md).

## License

This repository is [MIT licensed](./LICENSE).
