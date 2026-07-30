import {
  Row,
  Column,
  ColumnLayouts,
  Heading,
  Paragraph,
  Divider,
  Table,
  Button,
} from "@unlayer/react-elements";
import { computeTotals, formatMoney } from "../data/sampleOrder.js";

const FONT = { label: "Helvetica", value: "helvetica,arial,sans-serif" };

/**
 * InvoiceContent
 *
 * This is the ONE component tree that gets rendered three different ways:
 *   - wrapped in <Email>    -> a transactional order-confirmation email
 *   - wrapped in <Page>     -> a hosted order-status / receipt web page
 *   - wrapped in <Document> -> a print-ready invoice (Print / Save as PDF)
 *
 * `mode` only changes small things that genuinely differ per surface
 * (e.g. showing a "View in browser" style CTA in email but not in the
 * printed document). Everything else — copy, layout, data — is shared.
 */
export function InvoiceContent({ order, mode = "email" }) {
  const { subtotal, tax, total } = computeTotals(order);
  const money = (n) => formatMoney(n, order.currency);

  const tableHeaders = ["Item", "Qty", "Price", "Total"];
  const tableData = order.items.map((item) => [
    item.name,
    String(item.qty),
    money(item.price),
    money(item.qty * item.price),
  ]);

  return (
    <>
      {/* Header */}
      <Row layout={ColumnLayouts.OneColumn} backgroundColor="#111827" padding="28px 32px">
        <Column>
          <Heading
            fontSize="20px"
            color="#ffffff"
            fontFamily={FONT}
            fontWeight="700"
          >
            {order.company.name}
          </Heading>
          <Paragraph
            html={`Order Confirmation &middot; #${order.orderNumber}`}
            color="#d1d5db"
            fontSize="13px"
            fontFamily={FONT}
          />
        </Column>
      </Row>

      {/* Greeting */}
      <Row layout={ColumnLayouts.OneColumn} backgroundColor="#ffffff" padding="28px 32px 8px">
        <Column>
          <Heading fontSize="18px" fontFamily={FONT} color="#111827">
            Thanks for your order, {order.customer.name.split(" ")[0]}!
          </Heading>
          <Paragraph
            html={`We're getting your order ready. Here's a summary for your records. Current status: <b>${order.status}</b>.`}
            fontSize="14px"
            fontFamily={FONT}
            color="#374151"
          />
        </Column>
      </Row>

      {/* Order meta + addresses */}
      <Row layout={ColumnLayouts.TwoEqual} backgroundColor="#ffffff" padding="8px 32px">
        <Column>
          <Paragraph
            html={`<b>Order date</b><br/>${order.orderDate}`}
            fontSize="13px"
            fontFamily={FONT}
            color="#374151"
          />
        </Column>
        <Column>
          <Paragraph
            html={`<b>Ship to</b><br/>${order.customer.name}<br/>${order.customer.address}`}
            fontSize="13px"
            fontFamily={FONT}
            color="#374151"
          />
        </Column>
      </Row>

      <Row layout={ColumnLayouts.OneColumn} backgroundColor="#ffffff" padding="16px 32px 0">
        <Column>
          <Divider color="#e5e7eb" />
        </Column>
      </Row>

      {/* Line items */}
      <Row layout={ColumnLayouts.OneColumn} backgroundColor="#ffffff" padding="20px 32px 0">
        <Column>
          <Table
            headers={tableHeaders}
            data={tableData}
            fontSize="13px"
            fontFamily={FONT}
            padding="10px"
            border={{
  borderTopColor: "#e5e7eb",
  borderTopWidth: "1px",
  borderTopStyle: "solid",
  borderRightColor: "#e5e7eb",
  borderRightWidth: "1px",
  borderRightStyle: "solid",
  borderBottomColor: "#e5e7eb",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderLeftColor: "#e5e7eb",
  borderLeftWidth: "1px",
  borderLeftStyle: "solid",
}}
headerColor="#374151"
contentColor="#111827"
          />
        </Column>
      </Row>

      {/* Totals */}
      <Row layout={ColumnLayouts.TwoEqual} backgroundColor="#ffffff" padding="16px 32px 0">
        <Column>
          <Paragraph html="" fontSize="1px" />
        </Column>
        <Column>
          <Paragraph
            html={`Subtotal: ${money(subtotal)}<br/>Shipping: ${money(order.shipping)}<br/>Tax: ${money(tax)}`}
            fontSize="13px"
            fontFamily={FONT}
            color="#374151"
            textAlign="right"
          />
          <Heading
            fontSize="16px"
            fontFamily={FONT}
            color="#111827"
            textAlign="right"
          >
            Total: {money(total)}
          </Heading>
        </Column>
      </Row>

      {/* CTA — only meaningful in email/web, omitted from the printed document */}
      {mode !== "document" && (
        <Row layout={ColumnLayouts.OneColumn} backgroundColor="#ffffff" padding="24px 32px">
          <Column>
            <Button
              href="https://example.com/orders/ORD-20482"
              backgroundColor="#111827"
              color="#ffffff"
              fontFamily={FONT}
              fontSize="14px"
              borderRadius="6px"
              padding="12px 24px"
            >
              {mode === "email" ? "View Order Online" : "Download Invoice PDF"}
            </Button>
          </Column>
        </Row>
      )}

      {/* Footer */}
      <Row layout={ColumnLayouts.OneColumn} backgroundColor="#f9fafb" padding="20px 32px">
        <Column>
          <Paragraph
            html={`${order.company.name} &middot; ${order.company.address}<br/>Questions? Reply to this email or contact ${order.company.email}`}
            fontSize="11px"
            fontFamily={FONT}
            color="#9ca3af"
          />
        </Column>
      </Row>
    </>
  );
}
