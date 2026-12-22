"use client";

import { useState } from "react";

// Every panel is rendered in the HTML (inactive ones are only "hidden"),
// so search engines can read the description and specifications.
export default function ProductTabs({ description, specs = [] }) {
  const tabs = [
    { key: "description", label: "Description" },
    { key: "specs", label: "Specifications" },
  ];
  const [active, setActive] = useState("description");

  return (
    <section className="pd-tabs-section">
      <div className="pd-tabs" role="tablist" aria-label="Product information">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`tab-${t.key}`}
            aria-controls={`panel-${t.key}`}
            aria-selected={active === t.key}
            className={active === t.key ? "active" : ""}
            onClick={() => setActive(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        id="panel-description"
        role="tabpanel"
        aria-labelledby="tab-description"
        className="pd-tab-content pd-description"
        hidden={active !== "description"}
      >
        {description ? (
          <div dangerouslySetInnerHTML={{ __html: description }} />
        ) : (
          <p>Contact us on WhatsApp for full product details.</p>
        )}
      </div>

      <div
        id="panel-specs"
        role="tabpanel"
        aria-labelledby="tab-specs"
        className="pd-tab-content"
        hidden={active !== "specs"}
      >
        {specs.length ? (
          <table className="pd-specs">
            <tbody>
              {specs.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Specifications will be shared with your quote on WhatsApp.</p>
        )}
      </div>
    </section>
  );
}