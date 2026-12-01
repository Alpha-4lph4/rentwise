# Security Review

## Summary

The original high-severity supply-chain risk has been fixed: the SDK is pinned
with SRI, and Cloudflare Pages serves a restrictive Content Security Policy and
additional security headers through `_headers`. A review of the requested
security checklist found no confirmed exploitable application vulnerability.
The CSP is generated for the configured Supabase project, preventing a
configuration mismatch when deploying to another project.

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH (fixed) | index.html | 15-20 | Supabase SDK previously loaded from a mutable major-version CDN reference without Subresource Integrity | 9/10 |
| 2 | ⚪ LOW (fixed) | scripts/build.mjs | 14-24 | CSP previously hardcoded the default Supabase project origin, which could block a build configured for another project | 9/10 |
| 3 | ⚪ LOW (mitigated) | app.js | 1670-1672 | Supabase's default auth persistence used localStorage; changed to sessionStorage per request | 9/10 |

## Findings

### 1. Mutable CDN dependency without Subresource Integrity — fixed

**Severity:** High  
**Confidence:** 9/10  
**Location:** [index.html](index.html#L15)

The original SDK reference was:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" defer></script>
```

That mutable reference has been replaced with the exact `2.120.0` UMD bundle
and a SHA-384 SRI hash with `crossorigin="anonymous"`. The Cloudflare Pages
`_headers` file now applies a restrictive CSP, including a script allowlist for
that exact bundle and `frame-ancestors 'none'`, along with `nosniff`,
same-origin form/base restrictions, and a strict referrer policy.

The original risk was that a compromise of the CDN resource or upstream
package could execute arbitrary JavaScript in the application's origin and
interact with authenticated browser state and application data. SRI now causes
the browser to reject a script whose bytes do not match the pinned hash; CSP
also restricts which scripts and network endpoints the page can use.

**Ongoing considerations:**

- Recalculate and review the SRI hash whenever upgrading the SDK.
- Confirm the deployed Cloudflare Pages response includes these headers after deployment.

## Checklist review

No confirmed application vulnerability was identified in SQL injection, XSS,
CSRF, upload authorization, SSRF, access control/BOLA, JWT handling, exposed
secrets, default credentials, webhook handling, source maps, or application
logging. The static client delegates authentication and database enforcement
to Supabase; repository migrations define scoped permissions and RLS, but
whether they are applied in production cannot be verified locally.

The Supabase client now stores its session in `sessionStorage` rather than
`localStorage`, as requested. This reduces persistence across browser sessions
but does not make tokens inaccessible to JavaScript; an HttpOnly-cookie design
requires a trusted server component.

Verify the live Supabase project separately for applied migrations and RLS
policies, email-confirmation and redirect settings, MFA policy, Auth/API rate
limits, and storage bucket policies. Verify Cloudflare Pages is serving the
generated `_headers` file. Password hashing, CORS behavior, JWT signing keys,
and server-side platform permissions are managed by Supabase and cannot be
confirmed from this repository.
