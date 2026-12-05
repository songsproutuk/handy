import { Link } from "react-router-dom";
import { Shell } from "../components/layout.tsx";
import { usePageMeta } from "../components/seo.tsx";
import { popularTools, toolId, toolPath } from "../data/catalog.ts";

export function NotFoundPage() {
  usePageMeta("Page not found · Handy", "That page is not one of Handy’s tools.");
  return (
    <Shell>
      <div className="page-intro">
        <h1>That page isn’t here</h1>
        <p>The link may be mistyped. These are a few places to start.</p>
      </div>
      <p><Link className="back-link" to="/">← All tools</Link></p>
      <div className="pills">
        {popularTools().slice(0, 4).map((tool) => (
          <Link key={toolId(tool)} to={toolPath(tool)} className="pill">{tool.title}</Link>
        ))}
      </div>
    </Shell>
  );
}
