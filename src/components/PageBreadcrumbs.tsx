import { Link } from "react-router-dom";
import { breadcrumbItems } from "@/lib/siteSchema.mjs";

const PageBreadcrumbs = ({ path, label }: { path: string; label?: string }) => {
  const items = breadcrumbItems(path, label);
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="inline-flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
        {items.map(({ href, label: name }, index) => (
          <li key={href} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-muted-foreground/50">/</span>}
            {index === items.length - 1
              ? <span aria-current="page" className="font-medium text-primary">{name}</span>
              : <Link to={href} className="transition-colors hover:text-foreground">{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default PageBreadcrumbs;
