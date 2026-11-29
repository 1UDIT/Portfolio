"use client";

import { useEffect, useState } from "react";
import { Menu, X, Github, Linkedin, Download } from "lucide-react";

const links = [["Home", "home"], ["About", "about"], ["Experience", "experience"], ["Skills", "skills"], ["Projects", "projects"], ["Contact", "contact"]];

export default function NavBar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-35% 0px -55% 0px" });
    links.forEach(([, id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  return <header className="topbar"><div className="nav-inner"><a className="brand" href="#home" aria-label="Udit Sharma home">US<span>.</span></a><nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} className={active === id ? "nav-active" : ""} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="mobile-resume" href="/resume.pdf" download>Resume <Download size={14}/></a></nav><div className="nav-actions"><a className="nav-icon" href="https://github.com/1UDIT" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a className="nav-icon" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a className="nav-resume" href="/resume.pdf" download>Resume <Download size={14}/></a></div><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={21}/> : <Menu size={21}/>}</button></div></header>;
}
