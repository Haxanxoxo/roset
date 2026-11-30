# Roset order inquiries

Uses Node.js 22+ and the Resend HTTP API. No packages need installing, no Firebase, and no card data is collected. Orders are inquiries pending manual WhatsApp confirmation, not paid orders.

1. Revoke the API key previously shared in chat and create a replacement in Resend.
2. Put the replacement in `.env` as `RESEND_API_KEY`. `.env.example` documents all settings. Never put the key in frontend JavaScript.
3. Set `RESEND_FROM` and `ORDER_EMAIL_TO`. The Resend onboarding sender is for testing and can only send to your Resend account email. For production verify your domain in Resend and use a sender on that domain.
4. Run `npm start`, then open **http://localhost:3000**. File previews and a static-only server cannot submit inquiries.
5. For deployment use Node-capable hosting, set environment variables there, and set `SITE_ORIGIN` to the exact HTTPS origin of your store (without a trailing slash). Static hosting alone is insufficient. Keep `.env` off public hosting.

The owner email includes reference, name, reply-to email, WhatsApp link, delivery address, notes, products, quantities, catalog prices and items subtotal. Delivery charges are explicitly to be confirmed. The customer sees success only after Resend accepts the email; this does not guarantee inbox delivery. Monitor delivery status in Resend. No customer confirmation email is sent yet.

Prices are recalculated from `products.json`; products awaiting prices cannot be submitted. Retry requests use Resend idempotency (24-hour provider window). The browser keeps the cart and uses the same request ID while retrying unchanged details. A reload starts a new submission. There is no durable order database, stock reservation or order history; manage inquiries in your mailbox. The per-IP rate limit is in memory and resets on restart. For public hosting behind a proxy, configure abuse protection at the hosting layer; this server does not trust arbitrary forwarded IP headers.

`npm test` uses mocked email responses: no real messages or credentials. Before launch, submit one real test inquiry after configuring Resend and verify receipt, sender domain, contact details and final policies.

API documentation: https://resend.com/docs/api-reference/emails/send-email

## Vercel deployment

The project now includes `api/orders.js` and `vercel.json`. Use Framework Preset **Other**. The build copies only public assets to `dist`; the API function uses the shared backend and bundled catalog. Do not upload `.env`.

In Vercel Project Settings → Environment Variables, add the API key from your local `.env`, `RESEND_FROM=Roset <orders@rosetbags.com>`, `ORDER_EMAIL_TO=shoproset.official@gmail.com`, and `SITE_ORIGIN=https://rosetbags.com`. Redeploy after setting variables. Use the exact checkout origin; if you use www, configure the matching origin or redirect www to the apex domain.

Live test on 30 November 2026: Resend rejected the configured sender with HTTP 403 because rosetbags.com is not verified. In https://resend.com/domains add the domain and copy the DNS records provided by Resend to your DNS host, then verify. No test email was accepted. After verification and deployment, place one clearly marked test inquiry and check inbox and Resend delivery status.

Local tests cover raw HTTP and parsed Vercel request bodies. The Vercel deployment itself has not been performed from this workspace. In-memory rate limiting is per serverless instance; enable Vercel firewall/rate controls for public traffic.
