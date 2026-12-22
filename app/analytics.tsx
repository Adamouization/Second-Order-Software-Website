"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import styles from "./analytics.module.css";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const key = "sos:analytics:v2";
const container = "GTM-P5BS3DR7";
let started = false;
type Choice = "accepted" | "rejected";
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function readChoice() {
  try {
    const value = localStorage.getItem(key);
    if (value === "accepted" || value === "rejected") return value;
  } catch {
    // Blocked storage must never opt someone into tracking.
    return "unavailable";
  }
  return null;
}

function subscribe(refresh: () => void) {
  window.addEventListener(key, refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener(key, refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

function useChoice() {
  return useSyncExternalStore(subscribe, readChoice, () => "loading" as const);
}

export function trackEnquiry() {
  if (!started || readChoice() !== "accepted") return;
  try {
    window.dataLayer?.push({ event: "enquiry_sent" });
  } catch {
    // An optional analytics tag must never change the delivery status.
  }
}

function startAnalytics() {
  if (started || readChoice() !== "accepted") return;
  started = true;
  const layer = (window.dataLayer ??= []);
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- GTM distinguishes Arguments commands from arrays.
    layer.push(arguments);
  };
  window.gtag("consent", "default", denied);
  window.gtag("consent", "update", { ...denied, analytics_storage: "granted" });
  window.gtag("js", new Date());
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = container;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${container}`;
  document.head.appendChild(script);
}

function clearAnalyticsCookies() {
  const domains = ["", `; Domain=${location.hostname}`];
  const labels = location.hostname.split(".");
  while (labels.length > 2) {
    labels.shift();
    domains.push(`; Domain=${labels.join(".")}`);
  }
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (
      !/^(_ga($|_)|_gid$|_gat($|_)|_gac_|_gcl_|__utm[abctvz]$|AMP_TOKEN$)/.test(
        name,
      )
    )
      continue;
    for (const domain of domains) {
      for (const path of new Set(["/", location.pathname])) {
        document.cookie = `${name}=; Max-Age=0; Path=${path}${domain}`;
      }
    }
  }
}

function applyChoice() {
  const value = readChoice();
  if (value === "accepted") {
    startAnalytics();
    return;
  }
  try {
    if (started) {
      document.getElementById(container)?.remove();
      window.gtag?.("consent", "update", denied);
    }
  } finally {
    try {
      if (started || value === "rejected") clearAnalyticsCookies();
    } finally {
      // Removing the script alone leaves the container's listeners running.
      if (started) location.reload();
    }
  }
}

function Buttons({ close }: { close?: () => void }) {
  const error = useRef<HTMLParagraphElement>(null);
  function choose(value: Choice) {
    try {
      localStorage.setItem(key, value);
    } catch {
      if (value === "rejected") {
        try {
          localStorage.removeItem(key);
        } catch {
          /* Storage is blocked. */
        }
      }
      if (error.current) error.current.hidden = false;
      if (value === "rejected") applyChoice();
      return;
    }
    close?.();
    window.dispatchEvent(new Event(key));
  }
  return (
    <div className={styles.buttons}>
      <button type="button" onClick={() => choose("rejected")}>
        Reject analytics
      </button>
      <button type="button" onClick={() => choose("accepted")}>
        Accept analytics
      </button>
      <p ref={error} role="alert" hidden>
        We couldn’t save your choice. Check your browser’s site storage
        settings.
      </p>
    </div>
  );
}

function Explanation({ close }: { close?: () => void }) {
  return (
    <p>
      Allow Google analytics cookies to measure visits and successful enquiries?
      No advertising. Change your choice in the footer.{" "}
      <Link href="/privacy#analytics" onClick={close}>
        Privacy notice
      </Link>
    </p>
  );
}

export function AnalyticsChoices() {
  const choice = useChoice();
  useEffect(() => {
    applyChoice();
    return subscribe(applyChoice);
  }, []);
  if (choice !== null && choice !== "loading") return null;
  return (
    <aside
      className={styles.banner}
      aria-label="Analytics preferences"
      suppressHydrationWarning
    >
      {/* Keep the first visit stable and hide the prompt before first paint
          for returning visitors. Only the hydrated component can start GTM. */}
      {choice === "loading" && (
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(["accepted","rejected"].includes(localStorage.getItem("${key}")))document.currentScript.parentElement.hidden=true}catch{document.currentScript.parentElement.hidden=true}`,
          }}
        />
      )}
      <div className={`wrap ${styles.content}`}>
        <Explanation />
        <Buttons />
      </div>
    </aside>
  );
}

export function ManageAnalytics() {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const choice = useChoice();
  const close = () => dialog.current?.close();
  if (choice === "loading") return null;
  return (
    <>
      <button
        type="button"
        className={styles.manage}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Cookie settings
      </button>
      <dialog className={styles.dialog} ref={dialog} aria-labelledby={titleId}>
        <h2 id={titleId}>Cookie settings</h2>
        <Explanation close={close} />
        <p>
          {choice === "accepted"
            ? "Analytics allowed. Rejecting will reload the page and may clear unsent form details."
            : choice === "unavailable"
              ? "Analytics off. Your browser is blocking preference storage."
              : "Analytics off."}
        </p>
        <Buttons close={close} />
        <button className={styles.manage} type="button" onClick={close}>
          Close
        </button>
      </dialog>
    </>
  );
}
