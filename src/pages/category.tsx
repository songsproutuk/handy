import { Link, useParams } from "react-router-dom";
import { Shell, catStyle } from "../components/layout.tsx";
import { usePageMeta } from "../components/seo.tsx";
import { findCategory, toolId, toolPath, toolsIn } from "../data/catalog.ts";
import { NotFoundPage } from "./not-found.tsx";

export function CategoryPage() {
  const { category: categoryId } = useParams();
  const category = findCategory(categoryId);
  const items = category ? toolsIn(category.id) : [];
  usePageMeta(
    category ? `${category.title} · Handy` : "Handy",
    category ? `${category.description} Free, and nothing is uploaded.` : "",
  );
  if (!category) return <NotFoundPage />;
  return (
    <Shell>
      <div style={catStyle(category)}>
        <Link className="back-link" to="/">← All tools</Link>
        <div className="page-intro">
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </div>
        <div className="tool-grid">
          {items.map((tool) => (
            <Link key={toolId(tool)} to={toolPath(tool)} className="tool-card">
              <strong>{tool.title}</strong>
              <small>{tool.description}</small>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
