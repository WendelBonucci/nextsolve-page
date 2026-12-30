"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { pages, route } from "./site";
export default function Header() {
  const path = usePathname(),
    menu = useRef<HTMLDialogElement>(null);
  function links(keys: (keyof typeof pages)[]) {
    return keys.map((k) => (
      <Link
        onClick={() => menu.current?.close()}
        key={k}
        href={route(k)}
        aria-current={path === route(k) ? "page" : undefined}
      >
        {pages[k][0]}
      </Link>
    ));
  }
  return (
    <header>
      <div className="shell bar">
        <Link className="brand" href="/">
          Next<span>Solve</span>
        </Link>
        <nav>
          {links(["About", "Service", "Projects", "Processes", "Blog"])}
        </nav>
        <Link className="btn" href="/contact">
          Contato <FiArrowUpRight />
        </Link>
        <button
          type="button"
          className="burger"
          aria-label="Abrir menu"
          onClick={() => menu.current?.showModal()}
        >
          <FiMenu />
        </button>
      </div>
      <dialog ref={menu} aria-label="Menu principal">
        <button
          aria-label="Fechar menu"
          type="button"
          onClick={() => menu.current?.close()}
        >
          <FiX />
        </button>
        {links([
          "About",
          "Service",
          "Projects",
          "Processes",
          "Blog",
          "Community",
          "Work",
          "contact",
          "Policy",
        ])}
      </dialog>
    </header>
  );
}
