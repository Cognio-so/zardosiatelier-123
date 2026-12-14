import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { SmartLink } from "@/components/site/Blocks";
import { navItems } from "@/lib/navigation";
import zaLogo from "@/assets/za-logo-opt.webp";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useRouterState({ select: (s) => s.location });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const toggle = (href: string) => setMenu((value) => (value === href ? null : href));

  return (
    <header className="fixed top-0 z-50 w-full border-b border-gold/20 bg-ink/95 text-ivory backdrop-blur">
      {pathname === "/" && !scrolled && !open && (
        <p className="border-b border-gold/20 px-3 py-2 text-center !text-[11px] uppercase tracking-[0.18em] text-gold-soft">
          Bespoke Hand Embroidery &amp; Embellishment | India · Worldwide Delivery
        </p>
      )}
      <div className="mx-auto flex h-[76px] max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-5 lg:px-8">
        <Link
          to="/"
          aria-label="Zardosi Atelier homepage"
          className="flex shrink-0 items-center gap-3"
        >
          <span className="relative hidden h-[42px] w-[78px] overflow-hidden sm:block">
            <img src={zaLogo} alt="" className="no-preview absolute left-0 top-0 w-full" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-[19px] uppercase leading-none tracking-[0.2em]">
              Zardosi
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.34em] text-gold-soft">
              Atelier
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setMenu(item.children ? item.href : null)}
              onMouseLeave={() => setMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null);
              }}
            >
              <div className="flex items-center gap-1 py-6">
                <SmartLink
                  href={item.href}
                  className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] hover:text-gold-soft ${
                    active(item.href) ? "text-gold-soft underline underline-offset-8" : ""
                  }`}
                >
                  {item.label}
                </SmartLink>
                {item.children && (
                  <button
                    type="button"
                    aria-expanded={menu === item.href}
                    aria-label={`${item.label} submenu`}
                    onClick={() => setMenu(item.href)}
                  >
                    <ChevronDown className="size-3.5" />
                  </button>
                )}
              </div>
              {item.children && menu === item.href && (
                <ul className="absolute left-0 top-full w-72 border border-gold/30 bg-ink py-3">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <SmartLink
                        href={child.href}
                        onClick={() => setMenu(null)}
                        className="block px-5 py-2 text-[14px] hover:bg-ivory/10 hover:text-gold-soft"
                      >
                        {child.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <SmartLink
            href="/contact?type=project"
            className="border border-gold bg-gold px-3 py-3 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-transparent hover:text-ivory sm:px-5 sm:text-[11px]"
          >
            Start Your Project
          </SmartLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="p-1 xl:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto px-6 py-4 xl:hidden"
        >
          {navItems.map((item) => (
            <div key={item.href} className="border-b border-ivory/10 py-3">
              <div className="flex items-center justify-between">
                <SmartLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl"
                >
                  {item.label}
                </SmartLink>
                {item.children && (
                  <button
                    type="button"
                    aria-expanded={menu === item.href}
                    aria-label={`${item.label} submenu`}
                    onClick={() => toggle(item.href)}
                    className="p-2"
                  >
                    <ChevronDown className={`size-5 ${menu === item.href ? "rotate-180" : ""}`} />
                  </button>
                )}
              </div>
              {item.children && menu === item.href && (
                <ul className="mt-2 pl-3">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <SmartLink
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-[15px] text-ivory/85"
                      >
                        {child.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
