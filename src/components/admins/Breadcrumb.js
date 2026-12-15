
import Link from "next/link";

export default function Breadcrumb({
  title = "Admin Dashboard",
  items = [
    { label: "Website", href: "/" },
    { label: "Admin", href: "/admin" },
  ],
}) {
  return (
    <div className="nxt-breadcrumb-bar">
      <div className="nxt-breadcrumb-title">{title}</div>

      {items.map((item, index) => (
        <span
          className="nxt-breadcrumb-item"
          key={`${item.href}-${index}`}
        >
          {index > 0 && (
            <span className="nxt-breadcrumb-separator me-2">
              ›
            </span>
          )}

          {item.href ? (
            <Link
              href={item.href}
              className="nxt-breadcrumb-link text-lg"
            >
              {item.label}
            </Link>
          ) : (
            <span className="nxt-breadcrumb-link text-lg">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
