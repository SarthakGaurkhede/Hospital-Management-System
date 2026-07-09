# MedDirectory — Hospital Console (Frontend)

A React (Vite) frontend for the `Hospital_Management_System` Spring Boot REST API
(`HospitalController`, mounted at `/hospital`, default port `8083`).

## What's included

- **Directory** — a live-updating list of every hospital (name, location, rating,
  contact info, address, doctors), with add / edit / delete.
- **Search Console** — a UI for every read endpoint on the backend: by name, by
  location, name+location, name-or-location, rating greater/less than, rating
  range, the JPQL location+range query, and the native-SQL ascending sort.
- **Data Tools** — bulk import (`POST /savemulti`) via pasted JSON, plus every
  bulk-delete route (by email, rating range, rating greater-than, rating+location,
  and delete-all) behind confirmation dialogs — delete-all requires typing
  `DELETE ALL` to confirm.

## Getting started

```bash
npm install
cp .env.example .env   # adjust VITE_API_BASE_URL if your backend runs elsewhere
npm run dev
```

The app expects the backend at `http://localhost:8083/hospital` by default
(see `.env.example`). Change `VITE_API_BASE_URL` in `.env` if your Spring Boot
app runs on a different host/port.

## CORS

The backend (`backend/.../HospitalController.java` in this project) already has
`@CrossOrigin(origins = "http://localhost:5173")` added so the Vite dev server
can call it directly. If you deploy the frontend somewhere else, add that origin
to the annotation (or switch to a project-wide `WebMvcConfigurer` bean covering
`/**`).

## Notes on the data model

- A hospital's `rating` drives a color-coded tier used throughout the UI:
  **4–5 = well rated** (green), **2–3 = fair** (amber), **0–1 = needs review** (red).
- `address` is a one-to-one, and `doctors` a one-to-many, both cascaded from the
  `Hospital` entity — the add/edit form lets you fill in an address and add/remove
  any number of doctor rows, and sends them as nested objects in the same request.
- The backend's `PUT /uptate/{id}` only updates `name`, `location`, `rating`,
  `email`, and `mobile` (per `HospitalService.updated`) — it does not currently
  persist address/doctor edits on update, only on creation. The form still
  collects those fields for consistency with the create flow and in case the
  backend logic is extended later.

## Project structure

```
src/
  api/hospitalApi.js       — one function per backend endpoint
  components/              — Sidebar, cards, modal form, confirm dialog, icons
  context/ToastContext.jsx — lightweight toast notifications
  pages/                   — DirectoryPage, SearchConsolePage, DataToolsPage
  styles/                  — design tokens, layout, component styles
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build locally
```
