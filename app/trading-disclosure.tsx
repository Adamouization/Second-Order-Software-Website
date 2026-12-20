"use client";

import { usePathname } from "next/navigation";
import { site } from "./site";

export default function TradingDisclosure() {
  if (usePathname() === "/consulting") {
    return null;
  }
  return (
    <small id="trading-disclosure">
      {site.name} is the trading name of {site.operator}, {site.status}.
    </small>
  );
}
