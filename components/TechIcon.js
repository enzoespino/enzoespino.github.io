import { ICONS, iconFor } from "@/lib/icons";

// Icono plano de una tecnología (hereda el color del texto). Decorativo: el nombre va aparte.
export default function TechIcon({ name, className }) {
  const icon = ICONS[name] ?? iconFor(name);
  if (!icon) return null;
  return (
    <svg viewBox={icon.vb} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      {icon.d.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
