# FELICET Application Architecture & Workflow Blueprint

This document provides a comprehensive technical overview of the architecture, folder structures, and end-to-end communication flows utilized in the FELICET ecosystem. It is designed to serve as a structural reference guide for developers looking to understand or rebuild a similar modern full-stack application.

---

## 1. End-to-End System Communication Flow

The application follows a decoupled client-server architecture. The React frontend interacts with the Express.js backend via RESTful APIs over HTTP, with data persistence managed by PostgreSQL/MySQL through Prisma ORM.

### 🔄 Architectural Flow Diagram
```mermaid
graph TD
    subgraph Browser Client (Frontend)
        UI["User UI Action (e.g. Color Picker)"] -->|State Update| LocalState["React Local State"]
        LocalState -->|Submit Form| APIHelper["themeApi.js helper"]
        APIHelper -->|HTTP Request| AxiosInst["Axios Instance (api.js)"]
        AxiosInst -->|Broadcast Key| LocalStorage["localStorage (storage event)"]
    end

    subgraph Node Server (Backend)
        AxiosInst -->|HTTP PATCH /api/command/theme/ADMIN| ExpressApp["Express App (app.js)"]
        ExpressApp -->|Order Matching| Router["Theme Router (theme.routes.js)"]
        Router -->|Controller Handler| Controller["Theme Controller (theme.controller.js)"]
        Controller -->|Service Logic| Service["Theme Service (theme.service.js)"]
    end

    subgraph Database Layer
        Service -->|Prisma Client Query| ORM["Prisma ORM"]
        ORM -->|SQL Command| DB[("Relational Database")]
    end

    DB -->|Retrieved Row| ORM
    ORM -->|JSON Data| Service
    Service -->|Success Payload| Controller
    Controller -->|HTTP 200 OK Response| AxiosInst
    AxiosInst -->|Update Context| Context["ThemeContext.jsx State"]
    Context -->|Apply CSS Variables| DOM["document.documentElement"]
    DOM -->|Refreshed UI| UI
    
    LocalStorage -->|Cross-Tab Event| Context
```

---

## 2. Directory Structure and Explanations

### 🛡️ Backend Server (`felicet-node-server/`)
The backend uses a structured **Route-Controller-Service** design pattern. This keeps routing protocols, payload sanitization, business algorithms, and database commands completely isolated.

```text
felicet-node-server/
├── prisma/                       # Database engine configuration.
│   └── schema/                   # Prisma database table definitions (Schema-split file structure).
├── src/                          # Server source folder.
│   ├── config/                   # Global constants, DB client setups, and process environment setups.
│   ├── controllers/              # Input/Output coordinators: extracts parameters, calls services, sends HTTP responses.
│   ├── middlewares/              # Route interceptors (Authentication token filters, CORS handlers, input sanitizers).
│   ├── routes/                   # Path mapping routing endpoints that point requests to target controllers.
│   ├── services/                 # Core business algorithms and direct Prisma database queries.
│   ├── utils/                    # Common helper modules (token generators, error objects, response formacters).
│   ├── validations/              # Joi or Zod schemas defining allowed parameters for incoming request payloads.
│   ├── app.js                    # Entry application setup defining general middleware orders and endpoint mounting.
│   └── server.js                 # Server bootstrapper that configures environmental ports and listens for HTTP events.
```

### 💻 Frontend Client (`felicet-super-admin-pannel/`)
The frontend is a single-page application (SPA) optimized with Vite.

```text
felicet-super-admin-pannel/
├── dist/                         # Compiled bundle directories output for web server deployment.
├── src/                          # Client source folder.
│   ├── components/               # UI components structured using the Atomic Design system.
│   │   ├── atoms/                # Smallest possible HTML building blocks (buttons, textboxes).
│   │   ├── molecules/            # Functional groups of atoms (cards, form input groups).
│   │   ├── organisms/            # Independent, complex interface sections (sidebars, headers).
│   │   └── templates/            # Layout shells defining grids and structural page grids.
│   ├── config/                   # Global constants, navigation settings, and sidebar structures.
│   ├── context/                  # Global React Context providers (User Sessions, Style Theme engines).
│   ├── data/                     # Local mockup lists and schemas.
│   ├── hooks/                    # Reusable React state lifecycle hooks.
│   ├── layouts/                  # Navigation frames and protected security routes checks.
│   ├── pages/                    # React page views mapped to router routes.
│   ├── services/                 # Custom Axios instances and REST query callers.
│   ├── styles/                   # Core CSS files, layout classes, responsive grid definitions.
│   ├── utils/                    # Helpers for local session storage, cookies, and page formatting.
│   ├── App.jsx                   # Sub-app layout or old route layouts.
│   └── main.jsx                  # Main entry point mounting React root node and registering route components.
```

---

## 3. Frontend Atomic Design System Structure

We organize component files inside `src/components` according to **Atomic Design**. This increases component reusability, simplifies automated styling, and isolates visual code.

```
                   [ ATOMS ]  (Buttons, inputs, text tags)
                       │
                       ▼
                 [ MOLECULES ]  (Cards, input layouts, form modules)
                       │
                       ▼
                 [ ORGANISMS ]  (Sidebar, Topbar headers)
                       │
                       ▼
                 [ TEMPLATES ]  (Structural layouts, Grid frames)
                       │
                       ▼
                   [ PAGES ]  (Route views with hooks & contexts)
```

### 🧪 Atoms
* **Definition:** Basic HTML tags wrapped in style classes. They cannot be broken down further, do not rely on other components, and are generic.
* **Example:** `Button.jsx`, `Input.jsx`, `Avatar.jsx`.
* **Sample Code (`Input.jsx`):**
  ```jsx
  export default function Input({ label, error, ...props }) {
    return (
      <div className="input-group">
        {label && <label className="input-label">{label}</label>}
        <input className={`input-field ${error ? 'error' : ''}`} {...props} />
        {error && <span className="input-error">{error}</span>}
      </div>
    );
  }
  ```

### 🧪 Molecules
* **Definition:** Combinations of two or more Atoms working together to form a simple functional component.
* **Example:** `LoginCard.jsx` (combines input fields and a button), `SubCommandForm.jsx` (combines dropdown selectors and submit triggers).

### 🧪 Organisms
* **Definition:** Complex, self-contained sections of the interface that organize multiple molecules and atoms into layout structures.
* **Example:** `Sidebar.jsx`, `Topbar.jsx`.

### 🧪 Templates
* **Definition:** Layout grids defining slots and container styles. They establish where header grids, sidebars, and center columns sit, without containing actual application data.
* **Example:** `SuperAdminTemplate.jsx`.

---

## 4. End-to-End Execution Trace (Example: Saving Theme Changes)

Here is exactly what happens behind the scenes when an administrator updates the brand color on the dashboard:

```
[ FRONTEND CLIENT ]
1. Color Picked: User clicks the primary color box on the UI, selecting '#3B82F6' (Blue).
2. Save Triggered: User clicks "Save Theme Changes".
3. API Trigger: 'ThemeControlPage' calls 'updateThemeConfig("ADMIN", { primaryColor: "#3B82F6", ... })'.
4. HTTP Send: Axios puts the request onto: 'PATCH http://localhost:4000/api/command/theme/ADMIN'.
5. Broadcast Event: Frontend writes 'localStorage.setItem("theme_updated_at", Date.now())'.

[ BACKEND EXPRESS ]
6. Match Prefix: Express catches 'PATCH /api/command/theme/ADMIN'. Since 'themeRoutes' is mounted above, it goes there.
7. Security Check: 'verifyJWT' extracts token, 'requireCommand' checks permissions.
8. Controller Call: 'theme.controller.js' extracts active body and passes color arguments to service layer.
9. Database Save: 'theme.service.js' calls 'prisma.systemTheme.update({ where: { portal }, data: { ... } })'.
10. Success Return: Server returns '200 OK' success payload back to browser.

[ CLIENT SYNCHRONIZATION ]
11. Local Update: The saving tab receives success response and executes context 'refreshTheme()'.
12. Cross-Tab Sync: Other open tabs detect the localStorage 'storage' event listener and run 'refreshTheme()'.
13. DOM Morph: Context updates style rules: 'document.documentElement.style.setProperty('--em', '#3B82F6')'.
14. Shading Blend: Automated blender updates sidebar variables '--sidebar' and '--sidebar2' to match blue automatically.
```

---

This architectural flow ensures a fast, modular, and dynamic user experience across all portals.
