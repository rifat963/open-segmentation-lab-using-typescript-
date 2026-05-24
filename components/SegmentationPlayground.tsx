"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import IoUDiceCalculator from "./IoUDiceCalculator";

type Mode = "semantic" | "instance" | "panoptic";
type Scene = "urban" | "microscopy" | "agriculture";

const SCENES: Record<Scene, { label: string; colors: string[] }> = {
  urban: {
    label: "Urban Street",
    colors: ["#4a7c59", "#7b9ea6", "#c8a96e", "#a85c5c", "#5a5a8a", "#888"],
  },
  microscopy: {
    label: "Microscopy Cell Field",
    colors: ["#7fb3c8", "#c87fb3", "#b3c87f", "#c8b37f", "#8fc87f", "#c88f7f"],
  },
  agriculture: {
    label: "Agricultural Field",
    colors: ["#5a8a5a", "#8aaa5a", "#aa8a5a", "#5a6a8a", "#8a5a6a", "#6a8a7a"],
  },
};

const CLASS_LABELS: Record<Mode, string[]> = {
  semantic: ["Road", "Building", "Vegetation", "Sky", "Vehicle", "Person"],
  instance: ["Car #1", "Car #2", "Person #1", "Person #2", "Bicycle #1", "Truck #1"],
  panoptic: ["Road (stuff)", "Sky (stuff)", "Car #1 (thing)", "Car #2 (thing)", "Person #1 (thing)", "Building (stuff)"],
};

function drawSegmentation(
  ctx: CanvasRenderingContext2D,
  mode: Mode,
  scene: Scene,
  uncertainty: number,
  layers: { image: boolean; mask: boolean; boundaries: boolean; labels: boolean }
) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const colors = SCENES[scene].colors;

  ctx.clearRect(0, 0, W, H);

  if (layers.image) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#d0dce8");
    grad.addColorStop(1, "#b0c4d8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  if (layers.mask) {
    const rng = (seed: number) => {
      let x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };

    const cells = 6;
    const cellW = W / cells;
    const cellH = H / cells;

    for (let row = 0; row < cells; row++) {
      for (let col = 0; col < cells; col++) {
        const idx = (row * cells + col) % colors.length;
        const hex = colors[idx];
        const jitterX = (rng(row * 17 + col * 31) - 0.5) * uncertainty * cellW * 0.6;
        const jitterY = (rng(row * 23 + col * 13) - 0.5) * uncertainty * cellH * 0.6;

        ctx.save();
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.roundRect(
          col * cellW + 2 + jitterX,
          row * cellH + 2 + jitterY,
          cellW - 4,
          cellH - 4,
          4
        );
        ctx.fill();
        ctx.restore();
      }
    }
  }

  if (layers.boundaries) {
    ctx.save();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    const cells = 6;
    for (let i = 1; i < cells; i++) {
      ctx.beginPath();
      ctx.moveTo(i * (W / cells), 0);
      ctx.lineTo(i * (W / cells), H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * (H / cells));
      ctx.lineTo(W, i * (H / cells));
      ctx.stroke();
    }
    ctx.restore();
  }

  if (layers.labels) {
    const labels = CLASS_LABELS[mode];
    const cells = 6;
    const cellW = W / cells;
    const cellH = H / cells;
    ctx.save();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    labels.forEach((label, i) => {
      const row = Math.floor(i / cells);
      const col = i % cells;
      const x = col * cellW + cellW / 2;
      const y = row * cellH + cellH / 2;
      ctx.fillText(label.length > 9 ? label.slice(0, 9) : label, x, y);
    });
    ctx.restore();
  }
}

export default function SegmentationPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("semantic");
  const [scene, setScene] = useState<Scene>("urban");
  const [uncertainty, setUncertainty] = useState(0.3);
  const [layers, setLayers] = useState({
    image: true,
    mask: true,
    boundaries: true,
    labels: true,
  });

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawSegmentation(ctx, mode, scene, uncertainty, layers);
  }, [mode, scene, uncertainty, layers]);

  useEffect(() => { redraw(); }, [redraw]);

  const toggleLayer = (key: keyof typeof layers) =>
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  const summary: Record<Mode, string> = {
    semantic: "Each region is assigned a class label. Objects of the same class share one color.",
    instance: "Each individual object gets a unique ID and mask, even if same class.",
    panoptic: "Stuff regions (sky, road) get class labels; thing instances get unique IDs.",
  };

  return (
    <div>
      <div className="playground-layout">
        <div className="playground-canvas-panel">
          <canvas
            ref={canvasRef}
            width={560}
            height={320}
            style={{ width: "100%", borderRadius: "6px", background: "#e0eaf2", display: "block" }}
            aria-label={`${mode} segmentation simulation on ${SCENES[scene].label} scene`}
          />
          <p style={{ fontSize: "0.82rem", color: "var(--color-muted)", marginTop: "10px", marginBottom: 0 }}>
            {summary[mode]}
          </p>
        </div>

        <div className="playground-controls">
          <div className="control-group">
            <label>Segmentation Mode</label>
            <div className="control-tabs" role="tablist">
              {(["semantic", "instance", "panoptic"] as Mode[]).map((m) => (
                <button
                  key={m}
                  className={`control-tab${mode === m ? " active" : ""}`}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                >
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Scene</label>
            <div className="control-tabs">
              {(Object.entries(SCENES) as [Scene, (typeof SCENES)[Scene]][]).map(([key, val]) => (
                <button
                  key={key}
                  className={`control-tab${scene === key ? " active" : ""}`}
                  onClick={() => setScene(key)}
                >
                  {val.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="uncertainty-slider">
              Uncertainty: {(uncertainty * 100).toFixed(0)}%
            </label>
            <input
              id="uncertainty-slider"
              className="range-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={uncertainty}
              onChange={(e) => setUncertainty(parseFloat(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>Layer Toggles</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {(Object.keys(layers) as (keyof typeof layers)[]).map((key) => (
                <label
                  key={key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    color: "var(--color-text)",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={layers[key]}
                    onChange={() => toggleLayer(key)}
                    style={{ accentColor: "var(--color-accent)" }}
                  />
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Legend</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {CLASS_LABELS[mode].map((label, i) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "3px",
                      background: SCENES[scene].colors[i % SCENES[scene].colors.length],
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: "0.78rem", color: "var(--color-muted)" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--color-primary-dark)", marginBottom: "20px" }}>
          IoU and Dice Calculator
        </h2>
        <IoUDiceCalculator />
      </div>
    </div>
  );
}
