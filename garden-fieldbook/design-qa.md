# Design QA

Source visual truth: /workspace/scratch/126622f4ffd8/generated_images/exec-0fb8e66c-92ad-4242-9669-c79101cf0f46.png (selected displayed option 1).
Target: mobile app-owned content, approximately 390 × 844 CSS pixels, excluding protected device chrome.
State: empty garden notebook.

final result: blocked

Browser-rendered implementation screenshot: unavailable. The managed sites-preview CLI reports the preview running, but the Cloud Browser returns “upstream connect error or disconnect/reset before headers. reset reason: connection termination”. Reload and a managed preview restart did not recover the route. No browser interaction tests or visual comparison could run. Do not treat build or deployment checks as visual verification.

Full-view and focused comparisons: blocked; density normalization and five fidelity surfaces (typography, layout, colors, imagery, copy) await rendered evidence. Do not claim visual fidelity passed.

Implementation: cream/forest-green notebook UI; dedicated botanical raster illustrations; home, field form, editable weekly tasks, filtered records table and details, monthly record frequency, bird/plant co-recording counts, ethics guide, IndexedDB storage, JSON backup/import with photos, CSV export. No seed records or invented results. User data is browser-local, not cloud-synced. Uploaded data never enters the project source.

Checks completed: TypeScript/Vite production build; protected mobile runtime integrity check; four Sites worker packaging tests. Primary interactions remain unverified in browser. Recheck visual target and all primary form/filter/backup flows when preview connectivity returns, then package and publish this same project ID without recreating it.

## Revision validation · 2026-12-01

Implemented calendar-date/backup validation and base-aware asset URLs for root/nested hosting. Integrity hashes updated for Vite base configuration, mobile asset paths and status/navigation image URLs; runtime interactions unchanged.

Passed locally: default production build; nested `/kck-website-/garden-fieldbook/` production build; integrity check; four Sites worker tests; four validation tests.

Added `tests/fieldbook.spec.ts` covering a record with photo, reload persistence, filtering, editing and JSON backup/restore. Browser test NOT passed: working Chromium is missing and Playwright download is blocked by HTTP 403. Visual fidelity and real-device testing remain unverified. Keep Draft. No merge or publication performed.
