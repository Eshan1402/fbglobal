import Link from "next/link";
import { site } from "@/config/site";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({
  items,
  tone = "paper",
}: {
  items: { href: string; label: string }[];
  tone?: "paper" | "band";
}) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="col-span-full">
      <ol
        className={`flex flex-wrap items-center gap-x-2 text-sm ${tone === "band" ? "text-on-band-muted" : "text-muted"}`}
      >
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i < all.length - 1 ? (
              <>
                <Link
                  href={item.href}
                  className="underline-offset-4 transition-colors hover:underline"
                >
                  {item.label}
                </Link>
                <span aria-hidden>/</span>
              </>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: `${site.url}${item.href}`,
          })),
        }}
      />
    </nav>
  );
}
