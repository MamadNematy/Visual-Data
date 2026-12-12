import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar-container">
      <h1 className="navbar-logo">
        Visual Data
        <img src="/assets/logos/Main-Logo.png" alt="VD-logo" />
      </h1>
      <button
        type="button"
        className="navbar-toggle"
        aria-label="منو"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <ul className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <li>خانه</li>
        <li>درباره ما</li>
        <li>خدمات</li>
        <li>نمونه کار</li>
        <li>تیم</li>
        <li>لیست کشویی ▼</li>
        <li>تماس با ما</li>
      </ul>
      <li>شروع</li>
    </div>
  );
}
