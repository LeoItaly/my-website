import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/usePageTitle";

const NotFoundPage = () => {
  usePageTitle("Page not found");
  return (
    <section className="page-x flex min-h-[70vh] flex-col justify-center pt-28">
      <p className="meta">404</p>
      <h1 className="mt-4 text-display-l">This page isn't here.</h1>
      <p className="mt-6 max-w-prose text-lead text-muted">
        The link may be old. The work, the university archive and my contact details are all one click away.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn-signal">Go to the homepage</Link>
        <Link to="/university" className="btn-ghost">University archive</Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
