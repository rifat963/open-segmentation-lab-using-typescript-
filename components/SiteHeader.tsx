"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

type NavLink = { label: string; href: string };
type NavDropdown = { label: string; children: NavLink[] };
type NavItem = NavLink | NavDropdown;

function isDropdown(item: NavItem): item is NavDropdown {
  return "children" in item;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Computer Vision Tasks",
    children: [
      { label: "Semantic Segmentation", href: "/semantic" },
      { label: "Instance Segmentation", href: "/instance" },
      { label: "Panoptic Segmentation", href: "/panoptic" },
      { label: "Object Detection", href: "/object-detection" },
      { label: "Object Tracking", href: "/tracking" },
      { label: "Self-Supervised Learning", href: "/ssl-segmentation" },
    ],
  },
  {
    label: "Courses",
    children: [
      { label: "CSE438 DIP", href: "/courses/cse438-dip" },
      { label: "CSE445 CV", href: "/courses/cse445-cv" },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "Evaluation Metrics", href: "/metrics" },
      { label: "Research Papers", href: "/papers" },
      { label: "Datasets", href: "/datasets" },
      { label: "Interactive Playground", href: "/playground" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

function DropdownItem({
  item,
  pathname,
}: {
  item: NavDropdown;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = item.children.some((c) => pathname.startsWith(c.href));

  return (
    <li className={`nav-dropdown${open ? " open" : ""}`} ref={ref}>
      <button
        className={`dropdown-toggle${isActive ? " active" : ""}`}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}{" "}
        <span className="dropdown-arrow" aria-hidden="true">
          ▾
        </span>
      </button>
      <ul className="dropdown-menu">
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              className={pathname === child.href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark">OSL</span>
          <span>Open Segmentation Lab</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
        </button>

        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navItems.map((item) => {
            if (isDropdown(item)) {
              return (
                <DropdownItem key={item.label} item={item} pathname={pathname} />
              );
            }
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
