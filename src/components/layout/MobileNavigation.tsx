"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import {
  primaryNavigation,
  secondaryNavigation,
  visitCta,
} from "@/content/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const titleId = `${panelId}-title`;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const opener = openRef.current;
    const previous = document.body.style.overflow;
    const desktop = window.matchMedia("(min-width: 64rem)");

    // A camada superior nativa do navegador não fica presa ao contexto de
    // empilhamento criado pelo header sticky com backdrop-filter.
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onDesktop);
    onDesktop();

    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
      if (!desktop.matches) opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const items = [
    ...primaryNavigation,
    ...secondaryNavigation.filter(
      (item) => !primaryNavigation.some((p) => p.href === item.href),
    ),
  ];

  return (
    <div className="lg:hidden">
      <button
        ref={openRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-olive)_30%,var(--color-sand))] text-ink"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        <span className="sr-only">Abrir menu</span>
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {open ? createPortal(
        <dialog
          ref={dialogRef}
          id={panelId}
          aria-labelledby={titleId}
          aria-modal="true"
          className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-graphite/45"
          onCancel={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="absolute inset-y-0 right-0 flex w-[min(100%,24rem)] max-w-full flex-col bg-ivory shadow-soft">
            <div className="flex items-center justify-between border-b border-sand px-4 py-4">
              <p id={titleId} className="font-display text-xl text-ink">Menu</p>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-sand"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">Fechar menu</span>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6">
              <ul className="space-y-1">
                {items.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-[var(--radius-md)] px-3 py-3 text-base font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]",
                          active
                            ? "bg-sage/35 text-olive"
                            : "text-ink hover:bg-sand/50",
                        )}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6">
                <Button
                  href={visitCta.href}
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {visitCta.label}
                </Button>
              </div>
            </nav>
          </div>
        </dialog>,
        document.body,
      ) : null}
    </div>
  );
}
