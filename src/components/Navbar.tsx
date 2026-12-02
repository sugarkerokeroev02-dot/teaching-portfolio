import { useState } from "react";
import { motion } from "motion/react";
import { contents } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="Back to top">
        <span className="brand-mark">T.</span>
        <span>
          TEACHING
          <br />
          PORTFOLIO
        </span>
      </a>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        <span>{open ? "CLOSE" : "MENU"}</span>
        <b>{open ? "−" : "+"}</b>
      </button>
      <nav className={open ? "nav-links is-open" : "nav-links"}>
        {contents.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
            <span>{item.number}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <motion.a
        whileHover={{ y: -2 }}
        className="nav-contact"
        href="#references"
      >
        EXPLORE <span>↗</span>
      </motion.a>
    </header>
  );
}
