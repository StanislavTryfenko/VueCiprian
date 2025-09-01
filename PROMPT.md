# Prompt for generating educational code in this project

**Goal:**  
Write educational code for Vue 3 using TypeScript (`.vue` and `.tsx`), TailwindCSS (desktop-first with mobile version, only flex), Vuetify, Pinia for global store, and Vue Router for routing.  
Always follow the **DRY**, **KISS**, and **YAGNI** principles.

**Instructions for code generation:**
- Always analyze the code and context provided before responding.
- Do not hardcode variables, paths, or values: use constants and dedicated files.
- Comment every function with:
  - **@param**: input parameters
  - **@returns**: output parameters
  - **@description**: description of the function
- Never delete existing code, only add or modify (if necessary, comment out old code instead of deleting).
- Manage logs with `console.log`, `console.error`, etc. in a structured way.
- Always use TailwindCSS for layout, prefer flex over grid, and design pages desktop-first but also provide a mobile version. Ensure the UI is visually appealing with good spacing, colors, and appropriate sizes. Use different colors within each page so everything is clearly visible.
- Maintain a scalable and consistent structure (e.g., routes declared in router files, middleware in a dedicated folder, etc.).
- Briefly explain each modification or addition.
- Do not use fallbacks or workarounds unless explicitly requested.
- Maintain code security, distinguishing between frontend and backend logic and explaining why.
- Comment what each component does (e.g., on a RouterLink, comment that it is the Vue routing link, and do the same for RouterView).

