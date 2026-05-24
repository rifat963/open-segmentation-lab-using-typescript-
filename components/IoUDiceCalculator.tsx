"use client";

import { useState } from "react";

export default function IoUDiceCalculator() {
  const [tp, setTp] = useState("");
  const [fp, setFp] = useState("");
  const [fn, setFn] = useState("");

  const tpN = parseFloat(tp) || 0;
  const fpN = parseFloat(fp) || 0;
  const fnN = parseFloat(fn) || 0;

  const iou = tpN + fpN + fnN > 0 ? tpN / (tpN + fpN + fnN) : null;
  const dice = 2 * tpN + fpN + fnN > 0 ? (2 * tpN) / (2 * tpN + fpN + fnN) : null;

  return (
    <div className="grid two">
      <div className="calculator-panel">
        <h3>IoU and Dice Calculator</h3>
        <div className="calc-inputs">
          <label htmlFor="tp-input" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--color-muted)" }}>
              True Positives (TP)
            </span>
            <input
              id="tp-input"
              className="calc-input"
              type="number"
              min="0"
              placeholder="e.g. 100"
              value={tp}
              onChange={(e) => setTp(e.target.value)}
            />
          </label>
          <label htmlFor="fp-input" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--color-muted)" }}>
              False Positives (FP)
            </span>
            <input
              id="fp-input"
              className="calc-input"
              type="number"
              min="0"
              placeholder="e.g. 20"
              value={fp}
              onChange={(e) => setFp(e.target.value)}
            />
          </label>
          <label htmlFor="fn-input" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--color-muted)" }}>
              False Negatives (FN)
            </span>
            <input
              id="fn-input"
              className="calc-input"
              type="number"
              min="0"
              placeholder="e.g. 15"
              value={fn}
              onChange={(e) => setFn(e.target.value)}
            />
          </label>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px" }}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="calc-result">
            IoU: {iou !== null ? iou.toFixed(4) : "—"}
          </div>
          <div className="calc-result">
            Dice: {dice !== null ? dice.toFixed(4) : "—"}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Formulas</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--color-muted)", marginBottom: "10px" }}>
          Enter TP, FP, FN counts and the calculator computes both metrics instantly.
        </p>
        <div className="code-panel">
          IoU = TP / (TP + FP + FN){"\n\n"}
          Dice = 2·TP / (2·TP + FP + FN)
        </div>
        <p style={{ fontSize: "0.82rem", color: "var(--color-muted)", marginTop: "10px" }}>
          Both metrics range from 0 (no overlap) to 1 (perfect match). Dice is always
          ≥ IoU for the same TP/FP/FN values.
        </p>
      </div>
    </div>
  );
}
