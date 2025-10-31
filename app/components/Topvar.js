

import Link from "next/link";
import React from "react";

export default function Topvar() {
  return (
    <nav className="nav shadow p-2 justify-content-between mb-3">
      <Link href="/" className="nav-link">🛒 NEXTCOM</Link>
      <div className="d-flex">
        <Link href="/login" className="nav-link">Login</Link>
        <Link href="/register" className="nav-link">Register</Link>
      </div>
    </nav>
  );
}
