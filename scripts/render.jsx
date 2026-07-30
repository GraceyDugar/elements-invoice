// Renders the SAME InvoiceContent tree to two static HTML outputs:
//   - dist/email.html    (email-safe HTML — table-based layout for Outlook/Gmail)
//   - dist/invoice.html  (print-ready HTML — open in a browser and "Print > Save as PDF")
//
// The third mode, the live web page, is served by Vite in dev/preview
// (see `npm run web`) since it's meant to be an interactive page, not a
// static file — but it's built from the exact same shared component.

import fs from "node:fs";
import path from "node:path";
import { renderToHtml } from "@unlayer/react-elements";
import { InvoiceEmail, InvoiceDocument } from "../src/templates/InvoiceTemplate.jsx";
import { sampleOrder } from "../src/data/sampleOrder.js";

const outDir = path.resolve("dist");
fs.mkdirSync(outDir, { recursive: true });

const emailHtml = renderToHtml(<InvoiceEmail order={sampleOrder} />, {
  title: `Order Confirmation - ${sampleOrder.orderNumber}`,
});
fs.writeFileSync(path.join(outDir, "email.html"), emailHtml);
console.log("✓ dist/email.html");

const documentHtml = renderToHtml(<InvoiceDocument order={sampleOrder} />, {
  title: `Invoice - ${sampleOrder.orderNumber}`,
});
fs.writeFileSync(path.join(outDir, "invoice.html"), documentHtml);
console.log("✓ dist/invoice.html  (open in a browser and Print → Save as PDF)");

console.log("\nDone. Run `npm run web` to view the live web-page version.");
