# Auth Exercise – Deployment Report

## Project Information
- Frontend: https://auth-frontend-self-pi.vercel.app/
- Backend: https://auth-deployment-exercise.onrender.com
- Frontend hosting: Vercel
- Backend hosting: Render
- GitHub repository: https://github.com/mia-kay/auth-frontend

## Deployment Issues and Fixes

### Issue 1: Missing SPA Rewrite Configuration

**Problem:** The Vercel deployment did not initially have a rewrite configuration for handling React single-page application routes.

**Fix:** Added a `vercel.json` file with a rewrite rule directing application routes to `/index.html`.

**Verification:** The configuration was committed and pushed to GitHub. Vercel successfully deployed commit `9a5b657`. A test of a non-existent route returned the application's HTML page successfully.

### Issue 2: Backend Service Unavailable

**Problem:** During live signup testing, the frontend remained in a loading state.

**Investigation:** The deployed frontend was confirmed to use the correct backend URL. A direct backend request took approximately 421 seconds and returned HTTP 503 with Render's `hibernate-wake-error` response.

**Finding:** The issue appears to be with the Render backend service waking from hibernation, rather than an incorrect frontend API configuration.

**Status:** Unresolved. Full signup, signin and CRUD testing remain blocked until the backend responds successfully.

## Testing Summary

- Frontend deployment: Successful.
- Production SPA rewrite: Verified.
- Frontend API URL: Confirmed in deployed production bundle.
- Backend availability: Unsuccessful during testing.
- Full end-to-end functionality: Not verified due to backend unavailability.
