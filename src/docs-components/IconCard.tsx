import { useState } from "react";
import {
  ICON_NAMES,
  ICON_PATHS,
  ICON_CATEGORIES,
  ICON_LABELS_ZH,
  type CategoryKey,
  type IconName,
} from "../../src/data";

interface IconCardProps {
  name: IconName;
}

const cardStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
  padding: "28px 16px 16px",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  background: "#ffffff",
  cursor: "pointer",
  userSelect: "none",
  transition:
    "border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease",
};

const cardHoverStyle: React.CSSProperties = {
  borderColor: "#3b82f6",
  boxShadow: "0 6px 18px -8px rgba(59, 130, 246, 0.35)",
  transform: "translateY(-2px)",
};

const iconWrapStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "56px",
  height: "56px",
  borderRadius: "10px",
  background: "#f8fafc",
  marginBottom: "2px",
};

const iconStyle: React.CSSProperties = {
  width: "32px",
  height: "32px",
};

const nameStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  color: "#111827",
  lineHeight: 1.2,
  textAlign: "center",
};

const enNameStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "#9ca3af",
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
  marginTop: "2px",
};

const codeStyle: React.CSSProperties = {
  marginTop: "4px",
  fontSize: "10.5px",
  color: "#6b7280",
  background: "#f3f4f6",
  padding: "3px 8px",
  borderRadius: "4px",
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
  maxWidth: "100%",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const hintStyle: React.CSSProperties = {
  position: "absolute",
  top: "8px",
  right: "8px",
  fontSize: "10px",
  color: "#9ca3af",
  opacity: 0,
  transition: "opacity 160ms ease",
  pointerEvents: "none",
};

const toastStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(59, 130, 246, 0.92)",
  color: "#ffffff",
  borderRadius: "10px",
  fontSize: "13px",
  fontWeight: 500,
  pointerEvents: "none",
  animation: "iconCardFadeIn 160ms ease",
};

export default function IconCard({ name }: IconCardProps) {
  const [hover, setHover] = useState(false);
  const [copied, setCopied] = useState(false);

  const code = `<sag-icon name="${name}" />`;
  const label = ICON_LABELS_ZH[name];
  const paths = ICON_PATHS[name];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleCopy}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCopy();
        }
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{ ...cardStyle, ...(hover ? cardHoverStyle : {}) }}
      aria-label={`复制 ${label} 图标代码`}
    >
      <div style={iconWrapStyle}>
        <svg
          className="docs-svg-icon is-active"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={iconStyle}
          dangerouslySetInnerHTML={{ __html: paths }}
        />
      </div>
      <div style={nameStyle}>{label}</div>
      <div style={enNameStyle}>{name}</div>
      <code style={codeStyle}>{code}</code>
      <span style={{ ...hintStyle, opacity: hover && !copied ? 1 : 0 }}>
        点击复制
      </span>
      {copied && <div style={toastStyle}>已复制 ✓</div>}
    </div>
  );
}

export function IconGrid({ category }: { category?: CategoryKey } = {}) {
  const names: readonly IconName[] = category
    ? ICON_CATEGORIES[category]
    : ICON_NAMES;
  return (
    <>
      <style>{`
        @keyframes iconCardFadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
          gap: "16px",
        }}
      >
        {names.map((name) => (
          <IconCard key={name} name={name} />
        ))}
      </div>
    </>
  );
}