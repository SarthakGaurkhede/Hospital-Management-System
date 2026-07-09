# Hospital Management System — Full Stack

This bundle contains both halves of the project:

```
backend/    — your original Spring Boot REST API (Hospital_Management_System-main)
frontend/   — the React (Vite) console built to consume it
```

## Run the backend

The project now runs on **MySQL** (switched from the original Oracle config).

1. Make sure MySQL is running locally, then create the database (or let the app
   create it — the JDBC URL below includes `createDatabaseIfNotExist=true`):
   ```sql
   CREATE DATABASE hospital_db;
   ```
2. Check `backend/src/main/resources/application.properties` and update the
   username/password if yours differ from the defaults (`root` / `root`):
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db?createDatabaseIfNotExist=true
   spring.datasource.username=root
   spring.datasource.password=root
   ```
3. Run it:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

It starts on port `8083` with the API mounted at `/hospital`. Hibernate will
auto-create the tables on first run (`ddl-auto=update`). CORS has been enabled
for `http://localhost:5173` via `@CrossOrigin` on `HospitalController` so the
frontend can call it directly in development.

## Run the frontend

```bash
cd frontend
npm install
cp .env.example .env   # defaults to http://localhost:8083/hospital — adjust if needed
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

## What the frontend covers

- **Directory** — list, add, edit, delete hospitals (with nested address and a
  dynamic doctors list).
- **Search Console** — a UI for every read endpoint: by name, by location,
  name+location, name-or-location, rating greater/less-than, rating range,
  location+rating-range, and sort-by-rating.
- **Data Tools** — bulk import via pasted JSON (`POST /savemulti`) and every
  bulk-delete route, gated behind confirmation dialogs (delete-all requires
  typing "DELETE ALL").

See `frontend/README.md` for more detail on the frontend's structure, and a note
on the one field-scope quirk in `HospitalService.updated()` (the `PUT
/uptate/{id}` route only persists `name`, `location`, `rating`, `email`, and
`mobile` — not address/doctor changes).
