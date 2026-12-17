# Technical decisions

Status is Proposed until the owner approves it.

| Topic | Choice | Trade-off | Status |
|---|---|---|---|
| Language | JavaScript | Simpler now; TypeScript conversion costs work later | Approved |
| Repository | One repo: client, server, docs | Simple; deploy each folder separately | Proposed |
| Package manager | npm | Ships with Node | Proposed |
| Styling | CSS Modules + CSS variables | Build the design system ourselves | Proposed |
| Database access | pg + node-pg-migrate | More SQL to write | Proposed |
| Vector search | pgvector | One database to run | Proposed |
| Local database | PostgreSQL in Docker | Uses RAM; hosted free tier is fallback | Proposed |
| Auth | Email/password, server sessions, HttpOnly cookie | We own the security work | Proposed |
| LLM and embeddings | Decide at M5 | | Open |
| Storage and jobs | Decide at M4 | | Open |
| Hosting | Decide at M8 | | Open |
| Accessibility linting | eslint-plugin-jsx-a11y | Not installed: no release supports ESLint 10 yet; use Lighthouse and axe DevTools until then | Deferred |
