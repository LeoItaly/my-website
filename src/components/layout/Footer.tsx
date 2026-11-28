import { Link } from "react-router-dom";
import { profile } from "../../data/profile";

const Footer = () => (
  <footer className="border-t border-line">
    <div className="page-x flex flex-col gap-6 py-10 text-[0.92rem] text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.title}, {profile.location}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <a className="link-underline hover:text-ink" href={`mailto:${profile.email}`}>
            Email
          </a>
        </li>
        <li>
          <a className="link-underline hover:text-ink" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a className="link-underline hover:text-ink" href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <Link className="link-underline hover:text-ink" to="/university">
            University archive
          </Link>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
