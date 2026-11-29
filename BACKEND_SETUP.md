# Supabase setup

Rentwise uses Supabase Auth and a tenant-record table. Browser clients use only
the project's publishable/anon key; never put a `service_role` or secret key in
this app.

## Configure the database

1. Open the Supabase project's SQL Editor.
2. Run the contents of `supabase/schema.sql`.
3. Keep Row Level Security enabled on `public.rentwise_tenants`. The migration
   adds owner-only policies and an authenticated-only synchronization function.

## Configure the browser app

`supabase-config.js` is local and ignored by Git. It contains the Project URL
and publishable key. For another checkout, copy `supabase-config.example.js` to
`supabase-config.js` and fill in those two values.

Serve the site over localhost (for example, with VS Code Live Server); do not
open it using a `file://` URL. In Supabase Authentication settings, enable the
sign-in method you intend to use and add the local and deployed app URLs to the
allowed redirect URLs.

The app prompts before importing any existing browser-only tenant records into
a new account. Use test data first and verify separate accounts cannot see one
another's records before storing real renter information.

## Deploy for public use with Cloudflare Pages

The site is static HTML/CSS/JavaScript. In Cloudflare Pages, connect the
GitHub repository and configure:

- Framework preset: **None**
- Build command: `node scripts/build.mjs`
- Build output directory: `dist`
- Build variables: `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`

The build creates `dist/supabase-config.js` from those variables; the local
config is not committed. The publishable key is intended for browser use and
will be visible in the deployed JavaScript. Row Level Security protects the
data; never use a `service_role` or secret key here.

After the first deploy, add the Cloudflare Pages URL to Supabase Authentication
URL Configuration as the Site URL and an allowed redirect URL. Test signup,
email confirmation, password recovery, data persistence, and isolation between
two accounts before sharing the link. Password recovery redirects to the current
site origin, so keep both local and deployed URLs in the allowed redirect list.
Free-plan limits and terms can change.

## Enable renter payment review

After `supabase/schema.sql` has been run, run `supabase/payment_review.sql` in
the Supabase SQL Editor. It creates invite-only renter access, pending payment
reviews, and a private receipt bucket with a 5 MB limit for JPG, PNG, WebP, and
PDF files. No service-role key is needed in the browser.

Then run `supabase/payment_confirmations.sql`. It lets renters optionally
confirm owner-recorded or owner-approved payment amounts. Owner approval still
updates rent status immediately; renter confirmation is an additional
acknowledgement and does not change the balance.

After that, run `supabase/identity_proofs.sql`. It creates a separate private
bucket and owner/renter-scoped access for one consented identity document per
tenancy. Documents remain until the owner deletes them; they are not public and
are not automatically verified by Rentwise. Upload only when necessary and
with the renter’s explicit consent, and follow applicable local law.

Then run `supabase/owner_requests.sql`. It enables owners to send general tasks
or optional identity-document requests from a tenancy’s Payments dialog. Renters
can review requests from the notification bell, complete or decline general
requests with an optional response, and decline identity requests. An identity
request is marked complete only after the renter consents and successfully
uploads a document. Payment-correction notices show the owner’s latest rejection
for each rent period and link back to the renter’s payment form.

Finally, run `supabase/renter_request_tracking.sql`. It adds renter-to-owner
messages, persistent request history, owner replies and resolution, and
notifications for new renter messages, renter responses, and owner replies.
Requests and replies remain visible in the renter and owner request histories
after they are completed.

For renter email confirmation links, add `https://YOUR-PAGES-DOMAIN/**` to the
Supabase Authentication allowed redirect URLs. Keep the local development
redirect there as well. Owners create a one-time invitation link from a
tenant’s Payments dialog and share it privately; it expires after seven days.
Submitted amounts do not affect rent status until the owner approves them.
Approved and rejected receipts remain private until the owner deletes them.
Accounts with both owner records and renter access can choose a workspace after
sign-in; accounts with only one role open that workspace directly.

Pending renter payment submissions, renter messages, and renter responses appear
in the owner dashboard’s notification bell. The renter bell shows owner requests,
payment updates, and new owner replies. Counts refresh every 30 seconds while a
workspace is open and when the page becomes visible.
