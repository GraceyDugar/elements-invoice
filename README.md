# Elements Invoice — one component, three outputs

Built for the **Build with Elements Challenge**.

A single React component tree — an order invoice, with a header, customer
info, a line-item table, and totals — rendered three different ways using
[`@unlayer/react-elements`](https://github.com/unlayer/elements):

| Mode | Output | Real-world use |
|---|---|---|
| `<Email>` | Table-based, email-safe HTML | Order confirmation sent via Resend/SES/SendGrid |
| `<Page>` | Responsive, live React web page | Hosted "order status" page a customer can revisit |
| `<Document>` | Print-ready HTML | Downloadable invoice — open and "Print → Save as PDF" |

This is quite the exact problem Elements is built for: most apps end up
maintaining three separate implementations of the same invoice/receipt
(one hand-coded HTML email, one React page, one PDF template). Here it's
one file.

## Why this is useful

Every e-commerce or SaaS product needs an order confirmation email, an
order-status page, and a downloadable invoice — and they should all show
the *same* numbers, styled consistently. Normally that means three
codebases drifting out of sync. Here, `InvoiceContent.jsx` is the single
source of truth; `InvoiceEmail`, `InvoicePage`, and `InvoiceDocument` just
wrap it in the appropriate root component.

## Project structure

```
src/
  data/
    sampleOrder.js        # sample order data + total calculations
  templates/
    InvoiceContent.jsx     # the shared component tree (header, table, totals…)
    InvoiceTemplate.jsx    # <InvoiceEmail>, <InvoicePage>, <InvoiceDocument> wrappers
  main.jsx                 # mounts <InvoicePage> for the live web preview
scripts/
  render.jsx               # renders InvoiceEmail + InvoiceDocument to static HTML
index.html                 # Vite entry point for the web preview
screenshots/                # rendered output, see below
```

## Running it locally

```bash
npm install

# Render the email + print-ready document to dist/*.html
npm run render

# Serve the live web-page version at http://localhost:5173
npm run web
```

After `npm run render`, open `dist/email.html` in a browser to see the
order-confirmation email, or `dist/invoice.html` and use your browser's
Print dialog ("Save as PDF") to get a real PDF invoice.

## Screenshots

**Email** (`dist/email.html`)

![Email output](screenshots/email.png)

**Web page** (`npm run web`, live React)

![Web output](screenshots/web.png)

**Document / print-ready invoice** (`dist/invoice.html`)

![Document output](screenshots/document.png)

## Built with

- [`@unlayer/react-elements`](https://www.npmjs.com/package/@unlayer/react-elements) — the shared component tree, `Email`/`Page`/`Document` roots, and `renderToHtml`
- React 19 + Vite for the live web preview
- `tsx` to run the JSX render script directly with Node

---

Submitted for the [Build with Elements Challenge](https://github.com/unlayer/elements). `#BuiltWithElements`
