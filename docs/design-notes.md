# Design Notes & Iterations

* **2026-05-30 — Initial single-form draft:** Started with separate `useState` hooks and then a combined `form` state (`name`, `roles`, `day`, `start`, `end`) submitted together. This coupled employee creation to shift entry and did not scale when assigning multiple shifts to the same person.
* **2026-05-31 — Splitting workflows & lifting state:** Re-read the requirements and separated employee management (`EmployeeManager.jsx`) from shift assignment (`ShiftsAssignments.jsx`), lifting `employees` and `shifts` into `App.jsx` so the grid and weekly summary stay in sync.
* **2026-06-01 — Consecutive-day detection:** Mapped weekday names to ordered day indices, deduplicated worked days per employee using a `Set`, and sorted them numerically before checking consecutive runs.
