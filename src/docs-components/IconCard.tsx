import {
  ICON_NAMES,
  ICON_CATEGORIES,
  type CategoryKey,
  type IconName,
} from "../../src/data";
import "@jujiuyey/sag-icons";

interface IconCardProps {
  name: IconName;
}

const cardStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12px",
  padding: "20px 16px",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: "20px",
  alignItems: "center",
};

const colStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  color: "#9ca3af",
  textTransform: "uppercase",
};

const codeStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "#6b7280",
  background: "#f3f4f6",
  padding: "2px 6px",
  borderRadius: "4px",
};

const iconStyle: React.CSSProperties = {
  width: "2.5rem",
  height: "2.5rem",
};

export default function IconCard({ name }: IconCardProps) {
  return (
    <div style={cardStyle}>
      <div style={rowStyle}>
        <div style={colStyle}>
          <sag-icon name={name} style={iconStyle}></sag-icon>
          <span style={labelStyle}>Default</span>
        </div>
        <div style={colStyle}>
          <sag-icon name={name} class="is-active" style={iconStyle}></sag-icon>
          <span style={labelStyle}>Active</span>
        </div>
      </div>
      <code style={codeStyle}>{`<sag-icon name="${name}" />`}</code>
    </div>
  );
}

export function IconGrid({ category }: { category?: CategoryKey } = {}) {
  const names: readonly IconName[] = category
    ? ICON_CATEGORIES[category]
    : ICON_NAMES;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "12px",
      }}
    >
      {names.map((name) => (
        <IconCard key={name} name={name} />
      ))}
    </div>
  );
}
