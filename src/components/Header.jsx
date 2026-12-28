import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight, SquareTerminal } from "lucide-react";

export default function Header({ profile, navigation }) {
  const [light, setLight] = useState(
    document.documentElement.dataset.theme === "light",
  );
  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section"));
    function track() {
      setActive(
        sections.filter((el) => el.getBoundingClientRect().top <= 130).pop()
          ?.id || "overview",
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          e.currentTarget.querySelector(".toggle").focus();
        }
      }}
    >
      <div className="wrap bar">
        <a href="#overview" className="brand" onClick={() => setOpen(false)}>
          <SquareTerminal size={28} />
          {profile.name}
        </a>
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "expanded" : ""}>
          {navigation.map(([id, label]) => (
            <a
              className={id === "contact" ? "mobile-contact" : ""}
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
              onClick={() => setOpen(false)}
            >
              {{ overview: "Home", security: "Security", toolkit: "Skills" }[
                id
              ] || label}
            </a>
          ))}
        </nav>
        <button
          className="theme"
          aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
          onClick={toggleTheme}
        >
          {light ? <Moon size={19} /> : <Sun size={19} />}
        </button>
        <a className="talk" href="#contact" onClick={() => setOpen(false)}>
          Let's talk <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
