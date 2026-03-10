import { useState, useEffect, useCallback, useRef } from "react";

const BRAND_COLORS = [
  { name: "Blue", hex: "#445ca9" },
  { name: "Dk. Blue", hex: "#233068" },
  { name: "Lt. Blue", hex: "#7c98cf" },
  { name: "Green", hex: "#8baeaa" },
  { name: "Dk. Green", hex: "#50787e" },
  { name: "Lt. Green", hex: "#cce0ce" },
  { name: "Yellow", hex: "#e9ab3f" },
  { name: "Dk. Yellow", hex: "#b6762f" },
  { name: "Coral", hex: "#e76f52" },
  { name: "Dk. Coral", hex: "#b7513c" },
  { name: "Lt. Coral", hex: "#fabc9d" },
  { name: "Dk. Gray", hex: "#746f6e" },
  { name: "Med. Gray", hex: "#aaaaa9" },
  { name: "Lt. Gray", hex: "#cfcfd0" },
  { name: "Dk. Cream", hex: "#bfb099" },
  { name: "Med. Cream", hex: "#e0d1bd" },
  { name: "Lt. Cream", hex: "#f6efda" },
  { name: "Near Black", hex: "#2d2d2d" },
  { name: "Black", hex: "#000000" },
];

const FONTS = [
  { name: "Roboto Slab", value: "'Roboto Slab', Georgia, serif" },
  { name: "Lato", value: "'Lato', Corbel, sans-serif" },
  { name: "Georgia", value: "Georgia, serif" },
  { name: "Corbel", value: "Corbel, sans-serif" },
];

const WEIGHTS = [
  { label: "Light (300)", value: 300 },
  { label: "Regular (400)", value: 400 },
  { label: "Medium (500)", value: 500 },
  { label: "Bold (700)", value: 700 },
  { label: "Black (900)", value: 900 },
];

const STYLE_KEYS = [
  "title", "subtitle", "h1", "h2", "h3",
  "body", "figLabel", "figCaption", "footnote"
];

const STYLE_LABELS = {
  title: "Title",
  subtitle: "Subtitle",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  body: "Body",
  figLabel: "Figure/Table Label",
  figCaption: "Figure/Table Caption",
  footnote: "Footnote",
};

const SAMPLE_TEXT = {
  title: "Housing Needs Assessment",
  subtitle: "Regional Analysis — 2026 Update",
  h1: "3. Rental Market Conditions",
  h2: "3.2 Supply and Affordability Gap",
  h3: "3.2.1 Gap by Income Level",
  body: "The region's rental market has tightened considerably in recent years. With roughly 42,000 renter households across all income levels, the overall vacancy rate has dropped to 4.1%, well below the 7% threshold typically associated with a balanced market. Median gross rent now stands at approximately $1,280 per month, reflecting a 28% increase over the past five years that has far outpaced wage growth for low- and moderate-income workers.",
  body2: "As shown in Figure 3, the rental housing gap is concentrated among the lowest-income households. An estimated 5,608 renter households earning 30% AMI or below lack access to an affordable unit, making this the most underserved segment of the market. The gap narrows at higher income levels — 2,257 units for households at 31–50% AMI and 444 units at 51–80% AMI — while households earning above 80% AMI benefit from a substantial surplus of affordable options.",
  figLabel: "Figure 3.",
  figCaption: "Rental housing gap by AMI.",
  footnote: "1. The housing gap is the difference between the number of renter households in an income bracket and the number of units affordable and available to them. A negative value indicates a shortage.",
};

const BASE_PRESET = {
  title:      { font: 0, weight: 700, size: 28, lineHeight: 1.2, color: "#445ca9" },
  subtitle:   { font: 1, weight: 400, size: 16, lineHeight: 1.4, color: "#746f6e" },
  h1:         { font: 0, weight: 700, size: 22, lineHeight: 1.3, color: "#445ca9" },
  h2:         { font: 0, weight: 700, size: 17, lineHeight: 1.3, color: "#445ca9" },
  h3:         { font: 0, weight: 400, size: 14, lineHeight: 1.3, color: "#445ca9" },
  body:       { font: 1, weight: 400, size: 11, lineHeight: 1.6, color: "#2d2d2d" },
  figLabel:   { font: 1, weight: 700, size: 10, lineHeight: 1.4, color: "#2d2d2d" },
  figCaption: { font: 1, weight: 400, size: 9.5, lineHeight: 1.4, color: "#746f6e" },
  footnote:   { font: 1, weight: 400, size: 9, lineHeight: 1.4, color: "#746f6e" },
};

const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

function ColorSwatch({ hex, selected, onClick, name }) {
  return (
    <button
      onClick={onClick}
      title={`${name} (${hex})`}
      style={{
        width: 22,
        height: 22,
        borderRadius: 4,
        backgroundColor: hex,
        border: selected ? "2px solid #445ca9" : "1.5px solid #ddd",
        outline: selected ? "2px solid white" : "none",
        cursor: "pointer",
        flexShrink: 0,
        boxShadow: selected ? "0 0 0 1px #445ca9" : "none",
        padding: 0,
      }}
    />
  );
}

const lbl = {
  display: "block",
  fontSize: 10,
  fontWeight: 700,
  color: "#aaaaa9",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  marginBottom: 4,
  fontFamily: "'Lato', sans-serif",
};

const sel = {
  width: "100%",
  padding: "5px 6px",
  fontSize: 12,
  border: "1px solid #ddd",
  borderRadius: 4,
  background: "white",
  fontFamily: "'Lato', sans-serif",
  boxSizing: "border-box",
};

const numInput = {
  padding: "4px 5px",
  fontSize: 12,
  border: "1px solid #ddd",
  borderRadius: 4,
  textAlign: "center",
  fontFamily: "'Lato', sans-serif",
  boxSizing: "border-box",
};

function StyleControls({ label, config, onChange }) {
  const [open, setOpen] = useState(false);
  const font = FONTS[config.font];

  return (
    <div style={{ borderBottom: "1px solid #e8e8e8" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          padding: "10px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: open ? "#f8f7f4" : "transparent",
          border: "none",
          cursor: "pointer",
          fontFamily: "'Lato', sans-serif",
          fontSize: 13,
          boxSizing: "border-box",
        }}
      >
        <span style={{ fontWeight: 700, color: "#2d2d2d", flexShrink: 0 }}>{label}</span>
        <span style={{ color: "#aaaaa9", fontSize: 11, display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              backgroundColor: config.color,
              display: "inline-block",
              border: "1px solid #ddd",
              flexShrink: 0,
            }}
          />
          {font.name} {config.weight} · {config.size}pt
          <span style={{ fontSize: 16, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.15s" }}>▾</span>
        </span>
      </button>
      {open && (
        <div style={{ padding: "8px 12px 14px", background: "#f8f7f4", boxSizing: "border-box", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 14px" }}>
            <div>
              <label style={lbl}>Font</label>
              <select
                value={config.font}
                onChange={e => onChange({ ...config, font: Number(e.target.value) })}
                style={sel}
              >
                {FONTS.map((f, i) => (
                  <option key={f.name} value={i}>{f.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={lbl}>Weight</label>
              <select
                value={config.weight}
                onChange={e => onChange({ ...config, weight: Number(e.target.value) })}
                style={sel}
              >
                {WEIGHTS.map(w => (
                  <option key={w.value} value={w.value}>{w.label}</option>
                ))}
              </select>
            </div>
            <div style={{ minWidth: 0, overflow: "hidden" }}>
              <label style={lbl}>Size (pt)</label>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="range"
                  min={7}
                  max={40}
                  step={0.5}
                  value={config.size}
                  onChange={e => onChange({ ...config, size: Number(e.target.value) })}
                  style={{ flex: 1, accentColor: "#445ca9", minWidth: 0 }}
                />
                <input
                  type="number"
                  min={7}
                  max={40}
                  step={0.5}
                  value={config.size}
                  onChange={e => onChange({ ...config, size: Number(e.target.value) })}
                  style={{ width: 56, flexShrink: 0, ...numInput }}
                />
              </div>
            </div>
            <div style={{ minWidth: 0, overflow: "hidden" }}>
              <label style={lbl}>Line Height</label>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="range"
                  min={1.0}
                  max={2.2}
                  step={0.05}
                  value={config.lineHeight}
                  onChange={e => onChange({ ...config, lineHeight: Number(e.target.value) })}
                  style={{ flex: 1, accentColor: "#445ca9", minWidth: 0 }}
                />
                <input
                  type="number"
                  min={1.0}
                  max={2.2}
                  step={0.05}
                  value={config.lineHeight}
                  onChange={e => onChange({ ...config, lineHeight: Number(e.target.value) })}
                  style={{ width: 56, flexShrink: 0, ...numInput }}
                />
              </div>
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <label style={lbl}>Color</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {BRAND_COLORS.map(c => (
                <ColorSwatch
                  key={c.hex}
                  hex={c.hex}
                  name={c.name}
                  selected={config.color === c.hex}
                  onClick={() => onChange({ ...config, color: c.hex })}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Preview({ styles }) {
  const getStyle = (key) => {
    const s = styles[key];
    return {
      fontFamily: FONTS[s.font].value,
      fontWeight: s.weight,
      fontSize: `${s.size}pt`,
      lineHeight: s.lineHeight,
      color: s.color,
      margin: 0,
      padding: 0,
    };
  };

  return (
    <div
      style={{
        width: 816,
        minHeight: 980,
        background: "white",
        boxShadow: "0 1px 8px rgba(0,0,0,0.1)",
        padding: "72px 96px",
        fontFamily: "'Lato', sans-serif",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div style={{ marginBottom: 28 }}>
        <p style={getStyle("title")}>{SAMPLE_TEXT.title}</p>
        <p style={{ ...getStyle("subtitle"), marginTop: 6 }}>{SAMPLE_TEXT.subtitle}</p>
      </div>
      <div style={{ width: "100%", height: 1, background: "#e8e8e8", margin: "0 0 24px" }} />
      <p style={{ ...getStyle("h1"), marginBottom: 14 }}>{SAMPLE_TEXT.h1}</p>
      <p style={{ ...getStyle("body"), marginBottom: 18 }}>{SAMPLE_TEXT.body}</p>
      <p style={{ ...getStyle("h2"), marginBottom: 12 }}>{SAMPLE_TEXT.h2}</p>
      <p style={{ ...getStyle("body"), marginBottom: 18 }}>{SAMPLE_TEXT.body}</p>
      <p style={{ ...getStyle("h3"), marginBottom: 10 }}>{SAMPLE_TEXT.h3}</p>
      <p style={{ ...getStyle("body"), marginBottom: 18 }}>{SAMPLE_TEXT.body2}</p>

      <div style={{ margin: "14px 0 10px" }}>
        <img
          src={`${import.meta.env.BASE_URL}fig-sample.png`}
          alt="Rental housing gap by AMI"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: 3,
            marginBottom: 8,
            display: "block",
          }}
        />
        <p style={getStyle("figLabel")}>
          <span>{SAMPLE_TEXT.figLabel}</span>{" "}
          <span style={{ ...getStyle("figCaption"), display: "inline" }}>{SAMPLE_TEXT.figCaption}</span>
        </p>
      </div>

      <div style={{ marginTop: 48, borderTop: "1px solid #e8e8e8", paddingTop: 12 }}>
        <p style={getStyle("footnote")}>{SAMPLE_TEXT.footnote}</p>
      </div>
    </div>
  );
}

function ExportTable({ styles }) {
  const [showTextarea, setShowTextarea] = useState(false);
  const taRef = useRef(null);

  const buildText = () => {
    let rows = "Style\tFont\tWeight\tSize (pt)\tLine Height\tColor\n";
    for (const key of STYLE_KEYS) {
      const s = styles[key];
      rows += `${STYLE_LABELS[key]}\t${FONTS[s.font].name}\t${s.weight}\t${s.size}\t${s.lineHeight}\t${s.color}\n`;
    }
    return rows;
  };

  const handleCopy = () => {
    const text = buildText();
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      setShowTextarea(true);
      setTimeout(() => {
        if (taRef.current) {
          taRef.current.select();
        }
      }, 50);
    }
  };

  return (
    <div style={{ marginTop: 12 }}>
      <table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse", fontFamily: "'Lato', sans-serif" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #445ca9" }}>
            {["Style", "Font", "Weight", "Size", "LH", "Color"].map(h => (
              <th key={h} style={{ textAlign: "left", padding: "4px 6px", color: "#445ca9", fontWeight: 700, fontSize: 10, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STYLE_KEYS.map(key => {
            const s = styles[key];
            return (
              <tr key={key} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "4px 6px", fontWeight: 600 }}>{STYLE_LABELS[key]}</td>
                <td style={{ padding: "4px 6px" }}>{FONTS[s.font].name}</td>
                <td style={{ padding: "4px 6px" }}>{s.weight}</td>
                <td style={{ padding: "4px 6px" }}>{s.size}</td>
                <td style={{ padding: "4px 6px" }}>{s.lineHeight}</td>
                <td style={{ padding: "4px 6px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: s.color, display: "inline-block", border: "1px solid #ddd" }} />
                    {s.color}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button
        onClick={handleCopy}
        style={{
          marginTop: 8,
          padding: "6px 14px",
          fontSize: 12,
          fontFamily: "'Lato', sans-serif",
          fontWeight: 600,
          background: "#445ca9",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
        }}
      >
        Copy as tab-separated text
      </button>
      {showTextarea && (
        <div style={{ marginTop: 8 }}>
          <p style={{ fontSize: 11, color: "#746f6e", margin: "0 0 4px" }}>Select all and copy (Ctrl+C / Cmd+C):</p>
          <textarea
            ref={taRef}
            readOnly
            value={buildText()}
            style={{
              width: "100%",
              height: 140,
              fontSize: 10,
              fontFamily: "monospace",
              border: "1px solid #ddd",
              borderRadius: 4,
              padding: 6,
              boxSizing: "border-box",
              resize: "vertical",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [styles, setStyles] = useState(deepClone(BASE_PRESET));
  const [activePreset, setActivePreset] = useState("Base");
  const [customPresets, setCustomPresets] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [savingName, setSavingName] = useState("");
  const [showSaveInput, setShowSaveInput] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&family=Roboto+Slab:wght@300;400;500;700;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const updateStyle = useCallback((key, config) => {
    setStyles(prev => ({ ...prev, [key]: config }));
    setActivePreset(null);
  }, []);

  const loadBase = () => {
    setStyles(deepClone(BASE_PRESET));
    setActivePreset("Base");
    setShowExport(false);
  };

  const loadCustom = (name) => {
    const found = customPresets.find(p => p.name === name);
    if (found) {
      setStyles(deepClone(found.styles));
      setActivePreset(name);
      setShowExport(false);
    }
  };

  const savePreset = () => {
    const name = savingName.trim();
    if (!name) return;
    setCustomPresets(prev => {
      const filtered = prev.filter(p => p.name !== name);
      return [...filtered, { name, styles: deepClone(styles) }];
    });
    setActivePreset(name);
    setSavingName("");
    setShowSaveInput(false);
  };

  const deletePreset = (name) => {
    setCustomPresets(prev => prev.filter(p => p.name !== name));
    if (activePreset === name) {
      setActivePreset(null);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f0efeb", fontFamily: "'Lato', sans-serif" }}>
      <div
        style={{
          width: 380,
          flexShrink: 0,
          background: "white",
          borderRight: "1px solid #e0e0e0",
          overflowY: "auto",
          overflowX: "hidden",
          height: "100vh",
          position: "sticky",
          top: 0,
          boxSizing: "border-box",
        }}
      >
        <div style={{ padding: "16px 12px 12px", borderBottom: "1px solid #e8e8e8" }}>
          <img
            src={`${import.meta.env.BASE_URL}hda-logo-rgb-150_primary.png`}
            alt="HDAdvisors"
            style={{ width: 250, height: "auto", display: "block" }}
          />
          <p style={{ fontSize: 20, color: "#aaaaa9", margin: "2px 0 4px", fontFamily: "'Lato', sans-serif" }}>Typography Style Explorer</p>
          <p style={{ fontSize: 11, color: "#746f6e", margin: "0 0 12px", fontFamily: "'Lato', sans-serif" }}>
            Last updated: March 10, 2026
          </p>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <button
              onClick={loadBase}
              style={{
                padding: "5px 10px",
                fontSize: 11,
                fontFamily: "'Lato', sans-serif",
                fontWeight: activePreset === "Base" ? 700 : 400,
                background: activePreset === "Base" ? "#445ca9" : "#f0f0f0",
                color: activePreset === "Base" ? "white" : "#555",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Base
            </button>
            {customPresets.map(p => (
              <span key={p.name} style={{ display: "inline-flex", alignItems: "center", borderRadius: 4, overflow: "hidden", border: activePreset === p.name ? "none" : "1px solid #e0e0e0" }}>
                <button
                  onClick={() => loadCustom(p.name)}
                  style={{
                    padding: "5px 8px",
                    fontSize: 11,
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: activePreset === p.name ? 700 : 400,
                    background: activePreset === p.name ? "#445ca9" : "#f0f0f0",
                    color: activePreset === p.name ? "white" : "#555",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: 0,
                  }}
                >
                  {p.name}
                </button>
                <button
                  onClick={() => deletePreset(p.name)}
                  title={`Delete "${p.name}"`}
                  style={{
                    padding: "5px 5px",
                    fontSize: 11,
                    fontFamily: "'Lato', sans-serif",
                    background: activePreset === p.name ? "#3a4f8f" : "#e8e8e8",
                    color: activePreset === p.name ? "rgba(255,255,255,0.7)" : "#999",
                    border: "none",
                    borderLeft: activePreset === p.name ? "1px solid rgba(255,255,255,0.2)" : "1px solid #ddd",
                    cursor: "pointer",
                    borderRadius: 0,
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </span>
            ))}

            {!showSaveInput ? (
              <button
                onClick={() => setShowSaveInput(true)}
                style={{
                  padding: "5px 8px",
                  fontSize: 11,
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  background: "transparent",
                  color: "#445ca9",
                  border: "1px dashed #445ca9",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                + Save current
              </button>
            ) : (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <input
                  type="text"
                  value={savingName}
                  onChange={e => setSavingName(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") savePreset(); if (e.key === "Escape") { setShowSaveInput(false); setSavingName(""); } }}
                  placeholder="Preset name"
                  autoFocus
                  style={{
                    width: 100,
                    padding: "4px 6px",
                    fontSize: 11,
                    border: "1px solid #445ca9",
                    borderRadius: 3,
                    fontFamily: "'Lato', sans-serif",
                    outline: "none",
                  }}
                />
                <button
                  onClick={savePreset}
                  disabled={!savingName.trim()}
                  style={{
                    padding: "4px 8px",
                    fontSize: 11,
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    background: savingName.trim() ? "#445ca9" : "#ccc",
                    color: "white",
                    border: "none",
                    borderRadius: 3,
                    cursor: savingName.trim() ? "pointer" : "default",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={() => { setShowSaveInput(false); setSavingName(""); }}
                  style={{
                    padding: "4px 6px",
                    fontSize: 13,
                    fontFamily: "'Lato', sans-serif",
                    background: "transparent",
                    color: "#999",
                    border: "none",
                    cursor: "pointer",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>

        {STYLE_KEYS.map(key => (
          <StyleControls
            key={key}
            label={STYLE_LABELS[key]}
            config={styles[key]}
            onChange={(c) => updateStyle(key, c)}
          />
        ))}

        <div style={{ padding: "12px" }}>
          <button
            onClick={() => setShowExport(!showExport)}
            style={{
              width: "100%",
              padding: "8px",
              fontSize: 12,
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              background: showExport ? "#f6efda" : "#f0f0f0",
              color: "#2d2d2d",
              border: showExport ? "1px solid #e9ab3f" : "1px solid #ddd",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {showExport ? "Hide" : "View"} Style Settings
          </button>
          {showExport && <ExportTable styles={styles} />}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          padding: "32px 24px",
          overflowY: "auto",
        }}
      >
        <Preview styles={styles} />
      </div>
    </div>
  );
}
