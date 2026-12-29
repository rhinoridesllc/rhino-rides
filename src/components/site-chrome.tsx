import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Menu, Phone, X } from "lucide-react";
import { homeSectionId, isHomePath, prefersReducedMotion, scrollToHash } from "@/lib/hash-nav";
import { EMAIL, EMAIL_MAILTO, HOURS_LINE, PHONE_DISPLAY, PHONE_TEL, SOCIALS } from "@/lib/site";

const LINKS = [
  { href: "/#packages", label: "Packages" },
  { href: "/#work", label: "Work" },
  { href: "/#ceramic", label: "Ceramic" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#area", label: "Service areas" },
  { href: "/#faq", label: "FAQs" },
];

function onHomeSectionClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const href = event.currentTarget.getAttribute("href") ?? "";
  const id = homeSectionId(href);
  if (!id || !isHomePath() || !document.getElementById(id)) return;
  event.preventDefault();
  if (window.location.hash !== `#${id}`) history.pushState(null, "", `/#${id}`);
  scrollToHash(id);
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const node = event.target;
      if (!(node instanceof Element)) return;
      const link = node.closest("a");
      if (!link || link.target === "_blank" || !isHomePath()) return;
      const href = link.getAttribute("href") ?? "";
      if (href === "/") {
        event.preventDefault();
        if (window.location.hash) history.pushState(null, "", "/");
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        return;
      }
      const id = homeSectionId(href);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      if (window.location.hash !== `#${id}`) history.pushState(null, "", `/#${id}`);
      scrollToHash(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const solid = !overlay || scrolled || open;

  return (
    <header
      className={
        overlay
          ? `fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
              solid ? "border-b border-border bg-bg/95 backdrop-blur" : "border-b border-transparent bg-black/25 backdrop-blur-[2px]"
            }`
          : "sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/brand/logo-mark.png" alt="Rhino Rides" className="h-[6.75rem] w-auto" />
        </a>
        <nav className="hidden items-center gap-4 text-sm font-semibold lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onHomeSectionClick}
              className={overlay && !solid ? "text-white hover:text-white" : "text-muted hover:text-fg"}
            >
              {link.label}
            </a>
          ))}
          <a href={PHONE_TEL} className="inline-flex items-center gap-2 text-fg">
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <a
            href="/#packages"
            onClick={onHomeSectionClick}
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 font-bold tracking-wide text-primary-ink uppercase"
          >
            Book now
          </a>
        </nav>
        <button
          type="button"
          className={`inline-flex size-11 items-center justify-center rounded-md border lg:hidden ${
            overlay && !solid ? "border-white/40 text-white" : "border-border"
          }`}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-11 py-2 font-semibold"
              onClick={(event) => {
                setOpen(false);
                onHomeSectionClick(event);
              }}
            >
              {link.label}
            </a>
          ))}
          <a href={PHONE_TEL} className="min-h-11 py-2 font-semibold" onClick={() => setOpen(false)}>
            {PHONE_DISPLAY}
          </a>
          <a
            href="/#packages"
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-primary font-bold tracking-wide text-primary-ink uppercase"
            onClick={(event) => {
              setOpen(false);
              onHomeSectionClick(event);
            }}
          >
            Book now
          </a>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <a href="/" className="mb-3 inline-flex">
            <img src="/brand/logo-mark.png" alt="Rhino Rides" className="h-[7.875rem] w-auto" />
          </a>
          <p className="text-sm font-semibold tracking-widest text-muted uppercase">
            Mobile auto detailing · Hampton Roads
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            <a href={PHONE_TEL} className="text-fg">
              {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_MAILTO} className="text-fg">
              {EMAIL}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase">Hours of operation</p>
          <p className="mt-3 text-sm text-muted">{HOURS_LINE}</p>
          <a href="/policies" className="mt-4 inline-flex text-sm font-semibold text-fg">
            Policies
          </a>
          <nav aria-label="Company" className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            <a href="/about" className="text-fg">
              About
            </a>
            <a href="/contact" className="text-fg">
              Contact
            </a>
            <a href="/terms" className="text-fg">
              Terms
            </a>
            <a href="/policies/privacy" className="text-fg">
              Privacy
            </a>
          </nav>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase">Find us</p>
          <ul className="mt-3 space-y-1 text-sm">
            {SOCIALS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 py-4 text-center text-xs text-muted">
        Copyright © 2026 Rhino Rides - Auto Detailing Services. All rights reserved.
      </p>
    </footer>
  );
}
