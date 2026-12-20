"use client";

import { useState } from "react";

type Tab = "order" | "tracking";

/** Track123 order lookup (app proxy at /tools/tracking): two tabs, required-field errors, no backend. */
export function TrackingForm() {
  const [tab, setTab] = useState<Tab>("order");
  const [values, setValues] = useState({ order: "", contact: "", tracking: "" });
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState("");

  const fields =
    tab === "order"
      ? [
          { key: "order", label: "Order Number" },
          { key: "contact", label: "Email or Phone Number" },
        ]
      : [{ key: "tracking", label: "Tracking Number" }];

  const submit = () => {
    setTouched(true);
    if (fields.some((f) => !values[f.key as keyof typeof values].trim())) return;
    setResult("Could not find order. Please check your information and try again.");
  };

  return (
    <div className="track123_form_wrapper">
      <div className="track123_tab">
        {(["order", "tracking"] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`track123_tab_bar${tab === t ? " track123_tab_bar_color" : ""}`}
            onClick={() => {
              setTab(t);
              setTouched(false);
              setResult("");
            }}
          >
            {t === "order" ? "Order Number" : "Tracking Number"}
          </button>
        ))}
      </div>
      <div className="track123_input_wrapper">
        {fields.map(({ key, label }) => {
          const value = values[key as keyof typeof values];
          return (
            <div className="track123_input_container" key={key}>
              <input
                className="track123_form_input"
                placeholder={label}
                aria-label={label}
                value={value}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              />
              {touched && !value.trim() ? <div className="track123_form_error">{label} is required</div> : null}
            </div>
          );
        })}
        <button type="button" className="track123_form_button" onClick={submit}>
          Track Your Order
        </button>
        {result ? <p className="track123_result">{result}</p> : null}
      </div>
    </div>
  );
}
