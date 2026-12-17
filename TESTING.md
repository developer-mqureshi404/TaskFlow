# Manual integration checklist
All checks are pending until run against a real database.
- [ ] GET /api/health reports connected.
- [ ] Create task; POST returns 201 and task ID.
- [ ] Refresh browser; task persists.
- [ ] Edit priority and status; PUT returns 200 and dashboard updates.
- [ ] Search and filter tasks.
- [ ] Blank title POST returns 400.
- [ ] Invalid ID PUT/DELETE returns 400.
- [ ] Valid but absent ID returns 404.
- [ ] Delete task; DELETE returns 204; refresh confirms removal.
- [ ] Stop backend; UI shows error; restart and retry.
- [ ] Check mobile layout and production build.
Record actual results and fixes here.
