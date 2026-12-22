"use client";

import { useState } from "react";
import type { services } from "../../services";

const catalogues = {
  UK: ["Night Train", "Low Tide", "On the Line"],
  USA: ["Low Tide", "New Moon", "On the Line"],
  France: ["Night Train", "Red Sky"],
};

function Catalogue() {
  const [country, setCountry] = useState<"USA" | "France">("USA");
  const titles = catalogues.UK.filter((title) =>
    catalogues[country].includes(title),
  );
  return (
    <>
      <p>UK: {catalogues.UK.join(", ")}</p>
      <label>
        Compare with
        <select
          value={country}
          onChange={(e) =>
            setCountry(e.target.value === "USA" ? "USA" : "France")
          }
        >
          <option>USA</option>
          <option>France</option>
        </select>
      </label>
      <p>
        {country}: {catalogues[country].join(", ")}
      </p>
      <output>Available in both: {titles.join(", ")}</output>
    </>
  );
}

function InvoiceChecks() {
  const [missing, setMissing] = useState(false);
  const [price, setPrice] = useState(1050);
  const difference = price - 1000;
  return (
    <>
      <p>Invoice: 100 units at £{(price / 100).toFixed(2)} each.</p>
      <label>
        Invoice total: £{price.toLocaleString("en-GB")}
        <input
          type="range"
          min="950"
          max="1100"
          step="10"
          value={price}
          onChange={(e) => setPrice(e.target.valueAsNumber)}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={missing}
          onChange={(e) => setMissing(e.target.checked)}
        />{" "}
        Purchase order missing
      </label>
      {!missing && <p>Purchase order: 100 units at £10 each (£1,000).</p>}
      <output>
        {missing
          ? "Hold the invoice and request the purchase order."
          : difference
            ? `Send for review: £${Math.abs(difference)} ${difference > 0 ? "above" : "below"} the order total (${Math.abs(difference)}p per unit).`
            : "Exact match. Ready to post for payment."}
      </output>
    </>
  );
}

function FraudDetection() {
  const [cost, setCost] = useState(20);
  const reviewCost = 2;
  const a = 2 * cost;
  const b = cost + 6 * reviewCost;
  return (
    <>
      <p>
        Rule A misses both fraudulent payments. Rule B misses one and flags six
        legitimate payments. Each unnecessary review costs £{reviewCost}.
      </p>
      <label>
        Loss per missed fraudulent payment: £{cost}
        <input
          type="range"
          min="1"
          max="50"
          value={cost}
          onChange={(e) => setCost(e.target.valueAsNumber)}
        />
      </label>
      <output>
        A: £{a} · B: £{b}.{" "}
        {a === b
          ? "Same cost."
          : `Rule ${a < b ? "A" : "B"} saves £${Math.abs(a - b)}.`}
      </output>
    </>
  );
}

export default function Demo({
  slug,
}: {
  slug: (typeof services)[number]["slug"];
}) {
  if (slug === "software-engineering") return <Catalogue />;
  if (slug === "ai-engineering") return <InvoiceChecks />;
  return <FraudDetection />;
}
