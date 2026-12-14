import { SmartLink } from "@/components/site/Blocks";
import { footerGroups } from "@/lib/navigation";
import { CONTACT_EMAIL } from "@/lib/site-content";

const socials = [
  ["Instagram", "https://www.instagram.com/zardosi_atelier/"],
  ["LinkedIn", "https://www.linkedin.com/in/sajal-jain08"],
  ["WhatsApp", "https://wa.me/918826023527"],
];

const heading = "!text-[12px] font-bold uppercase tracking-[0.22em] text-gold-soft";
const link = "text-ivory/80 hover:text-gold-soft";

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-ink text-ivory">
      <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-10">
        <div className="col-span-2 md:col-span-1">
          <p className="font-serif text-2xl uppercase tracking-[0.2em]">Zardosi Atelier</p>
          <p className="mt-4 !text-[14px] leading-7 text-ivory/75">
            A luxury hand embroidery and embellishment atelier bringing together Indian heritage
            craftsmanship and contemporary design across fashion, couture, accessories and
            decorative textiles.
          </p>
          <p className="mt-4 !text-[12px] uppercase tracking-[0.18em] text-gold-soft">
            Established 2002 · India · Worldwide Delivery
          </p>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.label} aria-label={group.label}>
            <p className={heading}>{group.label}</p>
            <ul className="mt-4 space-y-2 text-[14px]">
              {group.links.map((item) => (
                <li key={item.href}>
                  <SmartLink href={item.href} className={link}>
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="col-span-2 md:col-span-1">
          <p className={heading}>Connect</p>
          <ul className="mt-4 space-y-2 text-[14px]">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={`break-all ${link}`}>
                {CONTACT_EMAIL}
              </a>
            </li>
            {socials.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-ivory/10 px-5 py-5 text-center !text-[12px] text-ivory/60">
        © {new Date().getFullYear()} Zardosi Atelier. All rights reserved.
      </p>
    </footer>
  );
}
