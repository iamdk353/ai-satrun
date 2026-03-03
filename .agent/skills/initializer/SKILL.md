---
name: project-initializer
description: Analyzes the current project state (tech stack, design tokens, voice) and updates the `brand-identity` and `brainstorming` skills to reflect reality. Use this when joining a new project, after significant architectural changes, or when the agent seems out of sync with the codebase.
---

# Project Initializer & Context Sync

## When to use this skill

- When you first join a project or open a new workspace.
- When the user mentions that your knowledge of the tech stack or design system is outdated.
- After major refactors or adding new libraries (e.g., switching from CSS modules to Tailwind).
- If you feel "lost" regarding the project's purpose or style.

## Workflow

1.  [ ] **Refer to Demo**: Invoke the `refer-demo` skill to analyze the `/Demo` folder (if available) for definitive project context.
2.  [ ] **Analyze Tech Stack**: Scan configuration files (`package.json`, `vite.config.ts`, etc.).
3.  [ ] **Analyze Design System**: Scan styling configurations (`tailwind.config.ts`, CSS files).
4.  [ ] **Analyze Brand/Voice**: Scan public-facing content (`public/`, `src/pages/`, `locales/`).
5.  [ ] **Update Skills**: Overwrite the resource files in `.agent/skills/brand-identity/resources/`.

## Instructions

### 1. Establish Baseline (Refer Demo)

**Action:**

- Invoke the `refer-demo` skill.
- Check if a `/Demo` folder exists in the project root.
- If it exists, read its contents to understand the intended final state. Use this as the "truth" when analyzing the current state.

### 2. Simplify & Analyze Tech Stack

Read the following files to understand the technical foundation:

- `package.json` (Dependencies, scripts)
- `tsconfig.json` (TypeScript configuration)
- `vite.config.ts` (Build tool configuration)
- `README.md` (Project overview)

**Action:** Update `.agent/skills/brand-identity/resources/tech-stack.md` with:

- **Core Frameworks**: (e.g., React, Vue, Next.js)
- **Build Tools**: (e.g., Vite, Webpack, Turborepo)
- **Styling Engine**: (e.g., Tailwind, Emotion, Sass)
- **State Management**: (e.g., Redux, Zustand, Context)
- **Key Libraries**: (e.g., various analysis libraries, UI component libraries)

### 2. Extract Design Tokens

Read the following files to understand the visual language:

- `tailwind.config.ts` (Colors, fonts, border radius)
- `src/index.css` or `src/App.css` (Global styles, CSS variables)
- `src/components/ui/` (Look for common patterns in base components)

**Action:** Update `.agent/skills/brand-identity/resources/design-tokens.json` with specific values for:

- **Colors**: Primary, Secondary, Background, verified from config.
- **Typography**: Font families, sizes.
- **Spacing/Layout**: any custom grid or spacing utility overrides.

### 3. Capture Voice & Tone

Read the following files to understand the brand personality:

- `src/pages/LandingPage.tsx` or equivalent home page.
- `public/locales/en/translation.json` (if exists).
- Any "About" or "Mission" page content.

**Action:** Update `.agent/skills/brand-identity/resources/voice-tone.md` with:

- **Personality**: (e.g., Professional vs. Playful, Corporate vs. Startup)
- **Writing Style**: (e.g., Concise, Technical, Emotive)
- **Do's and Don'ts**: Based on observed patterns (e.g., "Use 'Sign In', not 'Log In'").

### 4. Sync Brainstorming Context

**Action:**

- Check `docs/plans/` (if it exists) for recent design docs.
- If `docs/plans/` is empty or missing, create a brief summary of the project based on `README.md` and save it to `.agent/skills/brainstorming/resources/project-context.md` (create the directory if needed).

## Verification

After updating the files, run a quick validation:

1.  Read the newly updated files in `.agent/skills/brand-identity/resources/`.
2.  Ensure they are not empty and contain data derived from the _current_ project files, not generic placeholders.
