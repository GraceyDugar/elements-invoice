import React from "react";
import ReactDOM from "react-dom/client";
import { InvoicePage } from "./templates/InvoiceTemplate.jsx";
import { sampleOrder } from "./data/sampleOrder.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <InvoicePage order={sampleOrder} />
  </React.StrictMode>
);
