import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-off-white/5 bg-deep-charcoal px-6 py-12 text-off-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <Image
            src="/images/logo-light.png"
            alt="Vaylight"
            width={130}
            height={33}
            className="mx-auto h-7 w-auto sm:mx-0"
          />
          <p className="mt-2 text-sm text-off-white/50">
            bringing light to the field
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:items-end">
          <div className="flex items-center gap-4 text-sm">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber"
            >
              Instagram
            </a>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="hover:text-amber"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
          <p className="text-xs text-off-white/40">
            &copy; {year} Vaylight. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
