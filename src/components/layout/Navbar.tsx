import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import { profile } from "../../data/profile";

const items = [
  { label: "Work", to: "/#work" },
  { label: "How I work", to: "/#how" },
  { label: "Experience", to: "/#experience" },
  { label: "University", to: "/university" },
  { label: "Contact", to: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-bg/90 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="page-x flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link
          to="/"
          className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-ink"
        >
          Leonardo Rodovero
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {items.map((item) =>
            item.to.startsWith("/#") ? (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full px-3 py-2 text-[0.93rem] text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-[0.93rem] transition-colors hover:text-ink ${
                    isActive ? "text-ink" : "text-muted"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
          <ThemeToggle className="ml-1" />
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost ml-2 py-2"
          >
            Résumé
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-surface"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="border-t border-line md:hidden"
          >
            <div className="page-x flex flex-col py-4">
              {items.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="border-b border-line/60 py-3.5 font-display text-xl text-ink last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal mt-4 self-start"
              >
                Résumé (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
