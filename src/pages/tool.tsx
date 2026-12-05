import { Suspense, useLayoutEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ToolErrorBoundary } from "../components/boundary.tsx";
import { Shell, catStyle } from "../components/layout.tsx";
import { usePageMeta } from "../components/seo.tsx";
import { findCategory, findTool, toolId } from "../data/catalog.ts";
import { rememberTool } from "../lib/recent.ts";
import { getToolComponent } from "../tools/load.tsx";
import { NotFoundPage } from "./not-found.tsx";

export function ToolPage() {
  const params = useParams();
  const category = findCategory(params.category);
  const tool = findTool(params.category, params.tool);
  const Component = category && tool ? getToolComponent(category.id, tool.slug) : null;
  usePageMeta(
    tool ? `${tool.title} · Handy` : "Handy",
    tool ? `${tool.description} Works on your device. Nothing is uploaded.` : "",
  );
  useLayoutEffect(() => {
    if (tool) rememberTool(toolId(tool));
  }, [tool]);
  if (!category || !tool || !Component) return <NotFoundPage />;
  return (
    <Shell>
      <div className="tool" style={catStyle(category)}>
        <Link className="back-link" to={`/${category.id}`}>← {category.title}</Link>
        <div className="page-intro">
          <h1>{tool.title}</h1>
          <p>{tool.description}</p>
        </div>
        <ToolErrorBoundary resetKey={toolId(tool)}>
          <Suspense fallback={<p className="notice">Opening this tool…</p>}>
            <Component />
          </Suspense>
        </ToolErrorBoundary>
      </div>
    </Shell>
  );
}
