import { Email, Page, Document } from "@unlayer/react-elements";
import { InvoiceContent } from "./InvoiceContent.jsx";

// Email → order confirmation, sent via your email provider (Resend, SES, etc.)
export function InvoiceEmail({ order }) {
  return (
    <Email backgroundColor="#f3f4f6" contentWidth="600px">
      <InvoiceContent order={order} mode="email" />
    </Email>
  );
}

// Page → hosted order-status / receipt page a customer can visit any time
export function InvoicePage({ order }) {
  return (
    <Page backgroundColor="#f3f4f6" contentWidth="700px">
      <InvoiceContent order={order} mode="page" />
    </Page>
  );
}

// Document → print-ready invoice; open the generated HTML and "Print > Save as PDF"
export function InvoiceDocument({ order }) {
  return (
    <Document backgroundColor="#ffffff" contentWidth="700px">
      <InvoiceContent order={order} mode="document" />
    </Document>
  );
}
